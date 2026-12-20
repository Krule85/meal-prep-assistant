<?php
// Stravovanie: serverová časť (PHP 8 + MySQL/MariaDB). Nastavenia sú v config.php.
declare(strict_types=1);
ob_start(); // stray output (e.g. a BOM or blank line in config.php) must not spoil the JSON answer
require __DIR__ . '/config.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function out($v, int $code = 200): never { while (ob_get_level()) ob_end_clean(); http_response_code($code); echo json_encode($v, JSON_UNESCAPED_UNICODE); exit; }
function fail(int $code, string $err, string $msg = ''): never { out(['error' => $err, 'message' => $msg], $code); }

try {
  $dsn = defined('DB_DSN') ? DB_DSN : 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
  $pdo = new PDO($dsn, defined('DB_DSN') ? null : DB_USER, defined('DB_DSN') ? null : DB_PASS,
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
} catch (Throwable $e) { fail(500, 'db', 'Nepodarilo sa pripojiť k databáze. Skontrolujte údaje v config.php.'); }
$MY = $pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql';
$HTTPS = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
$IP = $_SERVER['REMOTE_ADDR'] ?? '?';
$NOW = time();

function schema(): void {
  global $pdo, $MY;
  $q = $MY ? [
    "CREATE TABLE IF NOT EXISTS ln_users (id INT AUTO_INCREMENT PRIMARY KEY, login VARCHAR(60) NOT NULL UNIQUE, name VARCHAR(60) NOT NULL, pass VARCHAR(255) NOT NULL, admin TINYINT NOT NULL DEFAULT 0, created INT NOT NULL) DEFAULT CHARSET=utf8mb4",
    "CREATE TABLE IF NOT EXISTS ln_sessions (token CHAR(64) CHARACTER SET ascii NOT NULL PRIMARY KEY, user_id INT NOT NULL, expires INT NOT NULL, KEY user_id (user_id)) DEFAULT CHARSET=utf8mb4",
    "CREATE TABLE IF NOT EXISTS ln_docs (path VARCHAR(255) CHARACTER SET ascii NOT NULL PRIMARY KEY, parent VARCHAR(255) CHARACTER SET ascii NOT NULL, data MEDIUMTEXT NOT NULL, updated INT NOT NULL, KEY parent (parent)) DEFAULT CHARSET=utf8mb4",
    "CREATE TABLE IF NOT EXISTS ln_limits (k VARCHAR(120) CHARACTER SET ascii NOT NULL PRIMARY KEY, n INT NOT NULL, t INT NOT NULL) DEFAULT CHARSET=utf8mb4",
  ] : [
    "CREATE TABLE IF NOT EXISTS ln_users (id INTEGER PRIMARY KEY AUTOINCREMENT, login TEXT NOT NULL UNIQUE, name TEXT NOT NULL, pass TEXT NOT NULL, admin INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL)",
    "CREATE TABLE IF NOT EXISTS ln_sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires INTEGER NOT NULL)",
    "CREATE TABLE IF NOT EXISTS ln_docs (path TEXT PRIMARY KEY, parent TEXT NOT NULL, data TEXT NOT NULL, updated INTEGER NOT NULL)",
    "CREATE INDEX IF NOT EXISTS ln_docs_parent ON ln_docs(parent)",
    "CREATE TABLE IF NOT EXISTS ln_limits (k TEXT PRIMARY KEY, n INTEGER NOT NULL, t INTEGER NOT NULL)",
  ];
  foreach ($q as $s) $pdo->exec($s);
  seedAdmin();
}
// Správca z config.php: vytvorí sa sám pri prvom otvorení stránky, keď ešte neexistuje žiadny účet.
// Vďaka tomu sa nemôže stať správcom ten, kto stránku otvorí prvý.
function seedAdmin(): void {
  global $pdo, $NOW;
  $n = defined('ADMIN_NAME') ? trim((string)ADMIN_NAME) : ''; $p = defined('ADMIN_PASSWORD') ? (string)ADMIN_PASSWORD : '';
  if ($n === '' || strlen($p) < 5 || mb_strlen($n) < 2 || mb_strlen($n) > 40) return;
  if (one('SELECT id FROM ln_users LIMIT 1')) return;
  try { run('INSERT INTO ln_users(login,name,pass,admin,created) VALUES(?,?,?,1,?)', [mb_strtolower($n), $n, password_hash($p, PASSWORD_DEFAULT), $NOW]); } catch (Throwable $e) {}
}
function one(string $sql, array $p = []) { global $pdo; $s = $pdo->prepare($sql); $s->execute($p); return $s->fetch(); }
function run(string $sql, array $p = []): void { global $pdo; $pdo->prepare($sql)->execute($p); }

// sign-in sessions: random token in an HttpOnly cookie, only its hash in the database
function setTok(string $v, int $exp): void { global $HTTPS; setcookie('ln_s', $v, ['expires' => $exp, 'path' => '/', 'secure' => $HTTPS, 'httponly' => true, 'samesite' => 'Lax']); }
function startSession(int $uid): void {
  global $NOW; $t = bin2hex(random_bytes(32));
  run('DELETE FROM ln_sessions WHERE expires<?', [$NOW]);
  run('INSERT INTO ln_sessions(token,user_id,expires) VALUES(?,?,?)', [hash('sha256', $t), $uid, $NOW + 180 * 86400]);
  setTok($t, $NOW + 180 * 86400);
}
function currentUser(): ?array {
  global $NOW; $t = $_COOKIE['ln_s'] ?? '';
  if (!preg_match('/^[a-f0-9]{64}$/', $t)) return null;
  return one('SELECT u.id,u.name,u.admin FROM ln_sessions s JOIN ln_users u ON u.id=s.user_id WHERE s.token=? AND s.expires>?', [hash('sha256', $t), $NOW]) ?: null;
}
function userOut(array $u): array { return ['id' => 'u' . $u['id'], 'name' => $u['name'], 'admin' => (bool)$u['admin'], 'ai' => AI_KEY !== '']; }

// simple counters against password guessing and runaway AI costs
function limited(string $k, int $max, int $win): bool { global $NOW; $r = one('SELECT n,t FROM ln_limits WHERE k=?', [$k]); return $r && $r['t'] > $NOW - $win && $r['n'] >= $max; }
function bump(string $k, int $win): void {
  global $NOW; $r = one('SELECT n,t FROM ln_limits WHERE k=?', [$k]);
  $fresh = !$r || $r['t'] <= $NOW - $win;
  run('REPLACE INTO ln_limits(k,n,t) VALUES(?,?,?)', [$k, $fresh ? 1 : $r['n'] + 1, $fresh ? $NOW : $r['t']]);
}

// document paths: segments of letters, digits and _-.~:@+ ; each person may touch only offers/* and data/users/<own id>/*
function checkPath(string $p, bool $doc, string $uid): void {
  $s = explode('/', $p);
  if (strlen($p) > 255 || count($s) > 16) fail(400, 'invalid_argument', 'Cesta je príliš dlhá.');
  foreach ($s as $x) if (!preg_match('/^[A-Za-z0-9_\-.~:@+]{1,200}$/', $x) || $x === '.' || $x === '..') fail(400, 'invalid_argument', 'Neplatná cesta.');
  if ((count($s) % 2 === 0) !== $doc) fail(400, 'invalid_argument', $doc ? 'Cesta nie je dokument.' : 'Cesta nie je kolekcia.');
  global $U;
  if (!empty($U['admin']) && $s[0] === 'data' && ($s[1] ?? '') === 'users' && isset($s[2]) && preg_match('/^u[0-9]+$/', $s[2])) return; // správca smie všetky účty
  $own = 'data/users/' . $uid;
  if (!($s[0] === 'offers' || $p === $own || str_starts_with($p, $own . '/'))) fail(403, 'forbidden', 'Sem nemáte prístup.');
}
function parentOf(string $p): string { return substr($p, 0, (int)strrpos($p, '/')); }

function claude(string $prompt): string {
  $msgs = [['role' => 'user', 'content' => $prompt]]; $text = '';
  for ($i = 0; $i < 3; $i++) {
    $body = ['model' => AI_MODEL, 'max_tokens' => 4096, 'messages' => $msgs,
      'tools' => [['type' => 'web_search_20250305', 'name' => 'web_search', 'max_uses' => 5]]];
    $ch = curl_init(defined('AI_URL') ? AI_URL : 'https://api.anthropic.com/v1/messages');
    curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 170,
      CURLOPT_HTTPHEADER => ['content-type: application/json', 'x-api-key: ' . AI_KEY, 'anthropic-version: 2023-06-01'],
      CURLOPT_POSTFIELDS => json_encode($body, JSON_UNESCAPED_UNICODE)]);
    $res = curl_exec($ch); $code = (int)curl_getinfo($ch, CURLINFO_RESPONSE_CODE); curl_close($ch);
    if ($res === false) fail(502, 'upstream_error', 'Služba AI neodpovedá.');
    $j = json_decode((string)$res, true) ?: [];
    if ($code === 429) fail(429, 'rate_limited', 'Limit služby AI je vyčerpaný.');
    if ($code >= 400) fail(502, 'upstream_error', (string)($j['error']['message'] ?? 'Chyba služby AI.'));
    foreach ($j['content'] ?? [] as $b) if (($b['type'] ?? '') === 'text') $text .= $b['text'];
    if (($j['stop_reason'] ?? '') !== 'pause_turn') break;
    $msgs[] = ['role' => 'assistant', 'content' => $j['content']];
  }
  return $text;
}

// ---------- requests ----------
$a = (string)($_GET['a'] ?? '');
$post = ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST';
if ($post && ($_SERVER['HTTP_X_APP'] ?? '') !== '1') fail(400, 'bad_request');
$in = $post ? (json_decode(file_get_contents('php://input') ?: 'null', true) ?: []) : $_GET;
$str = fn(string $k): string => is_string($in[$k] ?? null) ? $in[$k] : '';

if ($a === 'me') {
  schema(); $u = currentUser();
  $first = !one('SELECT id FROM ln_users LIMIT 1');
  out(['user' => $u ? userOut($u) : null, 'first' => $first, 'registration' => $first || (ALLOW_REGISTRATION && FAMILY_CODE !== '')]);
}
if (!$post && $a !== 'list' && $a !== 'users') fail(405, 'bad_request');

if ($a === 'register') {
  schema();
  if (limited('reg:' . $IP, 20, 3600)) fail(429, 'rate_limited', 'Priveľa pokusov. Skúste to o hodinu.');
  $first = !one('SELECT id FROM ln_users LIMIT 1');
  if (!$first) {
    if (!ALLOW_REGISTRATION || FAMILY_CODE === '') fail(403, 'closed', 'Registrácia nových účtov je vypnutá.');
    if (!hash_equals(FAMILY_CODE, $str('code'))) { bump('reg:' . $IP, 3600); fail(403, 'code', 'Nesprávny rodinný kód.'); }
  }
  $name = trim(preg_replace('/\s+/u', ' ', $str('name')) ?? ''); $pass = $str('password');
  if (mb_strlen($name) < 2 || mb_strlen($name) > 40) fail(400, 'name', 'Meno musí mať 2 až 40 znakov.');
  if (strlen($pass) < 5) fail(400, 'password', 'Heslo musí mať aspoň 5 znakov.');
  if (one('SELECT id FROM ln_users WHERE login=?', [mb_strtolower($name)])) fail(409, 'exists', 'Toto meno už niekto používa. Vyberte iné.');
  run('INSERT INTO ln_users(login,name,pass,admin,created) VALUES(?,?,?,?,?)', [mb_strtolower($name), $name, password_hash($pass, PASSWORD_DEFAULT), $first ? 1 : 0, $NOW]);
  $id = (int)$pdo->lastInsertId(); startSession($id);
  out(['user' => userOut(['id' => $id, 'name' => $name, 'admin' => $first ? 1 : 0])]);
}
if ($a === 'login') {
  schema();
  if (limited('login:' . $IP, 10, 900)) fail(429, 'rate_limited', 'Priveľa neúspešných pokusov. Skúste to o 15 minút.');
  $nm = trim($str('name')); $nm2 = trim(preg_replace('/\s+/u', ' ', $nm) ?? $nm);
  $u = one('SELECT id,name,pass,admin FROM ln_users WHERE login=?', [mb_strtolower($nm2)]) ?: ($nm2 !== $nm ? one('SELECT id,name,pass,admin FROM ln_users WHERE login=?', [mb_strtolower($nm)]) : null);
  // the password is tried as typed first (old accounts), then without surrounding spaces and with other Unicode forms of accents (phones write them differently)
  $ok = false; $pw = $str('password'); $cands = [$pw, trim($pw)];
  if (class_exists('Normalizer')) foreach ([$pw, trim($pw)] as $c) { foreach ([Normalizer::FORM_C, Normalizer::FORM_D] as $f) { $n = Normalizer::normalize($c, $f); if (is_string($n)) $cands[] = $n; } }
  if ($u) foreach (array_unique($cands) as $c) if (password_verify($c, $u['pass'])) { $ok = true; $pw = $c; break; }
  if (!$u || !$ok) { bump('login:' . $IP, 900); fail(401, 'auth', 'Nesprávne meno alebo heslo.'); }
  if (password_needs_rehash($u['pass'], PASSWORD_DEFAULT)) run('UPDATE ln_users SET pass=? WHERE id=?', [password_hash($pw, PASSWORD_DEFAULT), $u['id']]);
  startSession((int)$u['id']); out(['user' => userOut($u)]);
}
if ($a === 'logout') {
  $t = $_COOKIE['ln_s'] ?? ''; if ($t !== '') run('DELETE FROM ln_sessions WHERE token=?', [hash('sha256', $t)]);
  setTok('', 1); out(['ok' => true]);
}

$U = currentUser();
if (!$U) fail(401, 'auth', 'Prihláste sa.');
$UID = 'u' . $U['id'];

switch ($a) {
  case 'password':
    $u = one('SELECT pass FROM ln_users WHERE id=?', [$U['id']]);
    if (!password_verify($str('old'), $u['pass'])) fail(403, 'auth', 'Súčasné heslo nie je správne.');
    if (strlen($str('new')) < 5) fail(400, 'password', 'Nové heslo musí mať aspoň 5 znakov.');
    run('UPDATE ln_users SET pass=? WHERE id=?', [password_hash($str('new'), PASSWORD_DEFAULT), $U['id']]);
    run('DELETE FROM ln_sessions WHERE user_id=?', [$U['id']]); startSession((int)$U['id']);
    out(['ok' => true]);
  case 'users':
    if (!$U['admin']) fail(403, 'forbidden');
    $s = $pdo->query('SELECT id,name,admin FROM ln_users ORDER BY id');
    out(['users' => array_map(fn($r) => ['id' => 'u' . $r['id'], 'name' => $r['name'], 'admin' => (bool)$r['admin']], $s->fetchAll())]);
  case 'reset':
    if (!$U['admin']) fail(403, 'forbidden');
    $id = (int)substr($str('user'), 1);
    if (!one('SELECT id FROM ln_users WHERE id=?', [$id])) fail(404, 'not_found', 'Účet neexistuje.');
    if (strlen($str('password')) < 5) fail(400, 'password', 'Heslo musí mať aspoň 5 znakov.');
    run('UPDATE ln_users SET pass=? WHERE id=?', [password_hash($str('password'), PASSWORD_DEFAULT), $id]);
    run('DELETE FROM ln_sessions WHERE user_id=?', [$id]);
    out(['ok' => true]);
  case 'adm_overview':
    if (!$U['admin']) fail(403, 'forbidden');
    $out = [];
    foreach ($pdo->query('SELECT id,name,admin,created FROM ln_users ORDER BY id')->fetchAll() as $r) {
      $par = 'data/users/u' . $r['id']; $profiles = [];
      $q = $pdo->prepare('SELECT path,data FROM ln_docs WHERE parent=? ORDER BY path'); $q->execute([$par]);
      foreach ($q->fetchAll() as $d) {
        $pid = substr($d['path'], strlen($par) + 1);
        if (strncmp($pid, 'p_', 2) !== 0) continue;
        $j = json_decode($d['data'], true) ?: [];
        $sz = one('SELECT COALESCE(SUM(LENGTH(data)),0) AS n FROM ln_docs WHERE path=? OR SUBSTR(path,1,?)=?', [$d['path'], strlen($d['path']) + 1, $d['path'] . '/']);
        $profiles[] = ['id' => substr($pid, 2), 'name' => (string)($j['name'] ?? ''), 'sum' => (string)($j['sum'] ?? ''), 'created' => (int)($j['created'] ?? 0), 'bytes' => (int)($sz['n'] ?? 0)];
      }
      $out[] = ['id' => 'u' . $r['id'], 'name' => $r['name'], 'admin' => (bool)$r['admin'], 'created' => (int)$r['created'] * 1000, 'profiles' => $profiles];
    }
    out(['me' => $UID, 'users' => $out]);
  case 'adm_role':
  case 'adm_deluser':
  case 'adm_delprofile':
  case 'adm_export':
    if (!$U['admin']) fail(403, 'forbidden');
    $tid = $str('user'); if (!preg_match('/^u[0-9]+$/', $tid)) fail(400, 'invalid_argument');
    $n = (int)substr($tid, 1);
    if (!one('SELECT id FROM ln_users WHERE id=?', [$n])) fail(404, 'not_found', 'Účet neexistuje.');
    $base = 'data/users/' . $tid;
    if ($a === 'adm_role') {
      if ($tid === $UID) fail(400, 'self', 'Svoju rolu zmeniť nemôžete.');
      run('UPDATE ln_users SET admin=? WHERE id=?', [$str('admin') === '1' ? 1 : 0, $n]); out(['ok' => true]);
    }
    if ($a === 'adm_deluser') {
      if ($tid === $UID) fail(400, 'self', 'Svoj vlastný účet zmazať nemôžete.');
      run('DELETE FROM ln_sessions WHERE user_id=?', [$n]); run('DELETE FROM ln_users WHERE id=?', [$n]);
      run('DELETE FROM ln_docs WHERE path=? OR SUBSTR(path,1,?)=?', [$base, strlen($base) + 1, $base . '/']); out(['ok' => true]);
    }
    if ($a === 'adm_delprofile') {
      $pid = $str('profile'); if (!preg_match('/^[A-Za-z0-9_-]{1,60}$/', $pid)) fail(400, 'invalid_argument');
      $pp = $base . '/p_' . $pid;
      run('DELETE FROM ln_docs WHERE path=? OR SUBSTR(path,1,?)=?', [$pp, strlen($pp) + 1, $pp . '/']); out(['ok' => true]);
    }
    $q = $pdo->prepare('SELECT path,data FROM ln_docs WHERE path=? OR SUBSTR(path,1,?)=? ORDER BY path'); $q->execute([$base, strlen($base) + 1, $base . '/']);
    out(['docs' => array_map(fn($r) => ['path' => $r['path'], 'json' => $r['data']], $q->fetchAll())]);
  case 'list':
    $p = $str('path'); checkPath($p, false, $UID);
    $s = $pdo->prepare('SELECT path,data FROM ln_docs WHERE parent=? ORDER BY path'); $s->execute([$p]);
    out(['docs' => array_map(fn($r) => ['id' => substr($r['path'], strlen($p) + 1), 'json' => $r['data']], $s->fetchAll())]);
  case 'set':
    $p = $str('path'); checkPath($p, true, $UID); $json = $str('json');
    if (strlen($json) > 262144) fail(400, 'invalid_argument', 'Dokument je príliš veľký.');
    if (!is_object(json_decode($json))) fail(400, 'invalid_argument', 'Dokument musí byť objekt.');
    run('REPLACE INTO ln_docs(path,parent,data,updated) VALUES(?,?,?,?)', [$p, parentOf($p), $json, $NOW]);
    out(['ok' => true]);
  case 'del':
    $p = $str('path'); checkPath($p, true, $UID);
    run('DELETE FROM ln_docs WHERE path=?', [$p]); out(['ok' => true]);
  case 'deltree':
    $p = $str('path'); checkPath($p, true, $UID);
    run('DELETE FROM ln_docs WHERE path=? OR SUBSTR(path,1,?)=?', [$p, strlen($p) + 1, $p . '/']); out(['ok' => true]);
  case 'ai':
    if (AI_KEY === '') fail(404, 'not_granted', 'Vyhľadávanie cez AI nie je zapnuté.');
    $k = 'ai:' . $UID . ':' . date('Ymd');
    if (limited($k, AI_DAILY_LIMIT, 86400)) fail(429, 'rate_limited', 'Dnešný limit vyhľadávaní je vyčerpaný.');
    $prompt = $str('prompt'); if ($prompt === '' || strlen($prompt) > 30000) fail(400, 'invalid_request');
    bump($k, 86400); @set_time_limit(180);
    out(['text' => claude($prompt)]);
}
fail(404, 'bad_request', 'Neznáma požiadavka.');
