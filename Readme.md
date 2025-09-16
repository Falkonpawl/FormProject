# Fullstack Messages App

Простое клиент-серверное приложение для отправки и сохранения сообщений.

---

## 🛠 Стек технологий

- **Frontend:** React, TypeScript, Ant Design, Vite, Axios, React-Router  
- **Backend:** Express, TypeScript  
- **База данных:** PostgreSQL  
- **Контейнеризация:** Docker, Docker Compose  

---

## 📁 Структура проекта

```

project/
├── client/                # React приложение
│   ├── src/page/
│   │   ├── FormPage.tsx
│   │   └── WelcomePage.tsx
│   ├── App.tsx
│   └── main.tsx
│   ├── Dockerfile
│   └── package.json
│
├── db/
│   └── init.sql           # Скрипт инициализации базы
│
├── server/                # Express сервер на TypeScript
│   ├── index.ts
│   ├── db.ts
│   ├── Dockerfile
│   └── package.json
│
└── docker-compose.yml

````

---

## ⚡ Запуск проекта через Docker

1. Убедитесь, что Docker установлен:  
   [Docker Desktop](https://www.docker.com/products/docker-desktop)

2. Перейдите в корень проекта и выполните:

```bash
docker-compose up --build
````

* `--build` пересобирает образы, если код изменялся
* Контейнеры:

  * `messages-db` — база данных PostgreSQL
  * `messages-server` — сервер Express
  * `messages-client` — React фронтенд

3. После запуска:

* **Фронтенд:** [http://localhost:5173](http://localhost:5173)
* **Сервер API:** [http://localhost:4000/api/messages](http://localhost:4000/api/messages)

---

## 📝 Проверка работы

1. Откройте форму на фронтенде (`FormPage`) и отправьте сообщение.
2. Если всё успешно, появится всплывающее уведомление сверху.
3. Для проверки данных в базе:

### Через CLI

```bash
docker exec -it messages-db psql -U app -d messages_db
```

В psql:

```sql
-- посмотреть таблицы
\dt

-- посмотреть записи
SELECT * FROM messages;

-- выйти
\q
```

### Через GUI

Подключитесь любым клиентом (DBeaver, TablePlus, pgAdmin):

* **Host:** localhost
* **Port:** 5432
* **Database:** messages\_db
* **User:** app
* **Password:** secret

---

## 🔧 Остановка контейнеров

```bash
docker-compose down
```

> Данные Postgres сохраняются в volume `db-data`.


