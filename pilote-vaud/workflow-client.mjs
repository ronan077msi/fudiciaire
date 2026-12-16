export function preparerWorkflowClient(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS uploads_client (
    piece TEXT PRIMARY KEY, compte TEXT NOT NULL, dossier TEXT NOT NULL,
    annee TEXT NOT NULL, mime TEXT NOT NULL, upload_id TEXT NOT NULL UNIQUE,
    date_utc TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS publications_pieces (
    piece TEXT PRIMARY KEY, date_utc TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );`);
}
