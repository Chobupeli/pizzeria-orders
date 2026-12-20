# Pizzeria APP

Учебный проект веб-приложения для пиццерии, демонстрирующий взаимодействие серверного приложения на **Node.js (Express)** с реляционной базой данных **PostgreSQL** через ORM **Sequelize** в изолированных контейнерах **Docker**.

Проект реализует REST API для автоматизации процессов пиццерии (учёт клиентов, курьеров, категорий и позиций меню, прайс-листов и заказов) с автоматическим преобразованием имён полей в `snake_case`, кастомными SQL-запросами (*raw queries*), пагинацией и интерактивной документацией **Swagger (OpenAPI 3.0)**.

![Схема базы данных Pizzeria APP](db-schema.png)

---

## Инструкции по установке

Для локального запуска и развёртывания проекта необходимы установленные **Git**, **Node.js** и **Docker Desktop**.

1. Клонируйте Git-репозиторий и перейдите в директорию проекта:
```bash
git clone <https://github.com/Chobupeli/pizzeria-orders.git>
cd pizzeria-project
```

2. Установите локальные зависимости приложения (для разработки и линтинга):
```bash
cd pizzeria-app
npm install
cd ..
```

3. Проверьте конфигурационный файл переменных окружения `.env` в корневом каталоге проекта:
```env
PORT=6868
DB_HOST=db
DB_USER=pizzeria_user
DB_PASSWORD=pizzeria_pass
DB_NAME=pizzeria_db
DB_PORT=5432
```

4. Запустите контейнеры базы данных и приложения через Docker Compose:
```bash
docker compose up -d --build
```

---

## Использование

После успешного развёртывания сервер доступен по адресу `http://localhost:6868`.

### Основные эндпоинты REST API:
- `/api/clients` — клиенты (CRUD-операции)
- `/api/couriers` — курьеры (CRUD + поиск по типу транспорта `/by-vehicle/:vehicleType`)
- `/api/menu-categories` — категории меню (CRUD + поиск по названию `/search?q=...`)
- `/api/menu-items` — позиции меню (CRUD + пагинация `/paged?page=1&size=10` + фильтрация по категории `/by-category/:categoryId`)
- `/api/orders` — заказы (CRUD + фильтрация по статусу `/filter?status=new` + заказы клиента `/by-client/:clientId`)
- `/api/price-lists` — прайс-листы (CRUD + выборка по максимальной цене `/max-price/:maxPrice`)

### Примеры тестовых запросов (PowerShell):

```powershell
# Создание новой категории меню
$category = [System.Text.Encoding]::UTF8.GetBytes('{"name":"Пиццы","description":"Традиционные пиццы на тонком и пышном тесте"}')
Invoke-RestMethod -Uri "http://localhost:6868/api/menu-categories/" -Method Post -ContentType "application/json; charset=utf-8" -Body $category

# Получение позиций меню с пагинацией (1-я страница, 10 элементов)
Invoke-RestMethod -Uri "http://localhost:6868/api/menu-items/paged?page=1&size=10" -Method Get
```

---

## Вклад

Проект создан в учебных целях. Если вы хотите предложить улучшения:
1. Сделайте форк репозитория (*Fork*).
2. Создайте ветку для новой функциональности (`git checkout -b feature/amazing-feature`).
3. Зафиксируйте изменения (`git commit -m "Add some amazing feature"`).
4. Отправьте ветку на удалённый репозиторий (`git push origin feature/amazing-feature`).
5. Откройте **Pull Request** с описанием ваших изменений.

---

## Документация

Интерактивная спецификация API генерируется автоматически на