import * as SQLite from "expo-sqlite";

let db = null;

// Abre o banco no formato novo (async)
async function openDB() {
  if (!db) {
    db = await SQLite.openDatabaseAsync("cafe_livro.db");
  }
  return db;
}

// Criar tabela
export async function initDB() {
  const db = await openDB();

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS livros (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT,
      autor TEXT,
      genero TEXT,
      nota INTEGER,
      detalhes TEXT
    );
  `);
}

// Inserir livro
export async function adicionarLivro(titulo, autor, genero, nota, detalhes) {
  const db = await openDB();

  await db.runAsync(
    "INSERT INTO livros (titulo, autor, genero, nota, detalhes) VALUES (?, ?, ?, ?, ?)",
    [titulo, autor, genero, Number(nota), detalhes]
  );

  return true;
}

// Listar livros
export async function listarLivros() {
  const db = await openDB();

  const resultado = await db.getAllAsync(
    "SELECT * FROM livros ORDER BY id DESC"
  );

  return resultado;
}

// Deletar por ID
export async function deletarPorId(id) {
  const db = await openDB();

  await db.runAsync("DELETE FROM livros WHERE id = ?", [id]);

  return true;
}

// Apagar tudo (opcional)
export async function limparBanco() {
  const db = await openDB();

  await db.execAsync("DROP TABLE IF EXISTS livros");
}
