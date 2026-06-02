# ESN - מנהל משימות

אפליקציית ניהול משימות (Task Manager) הבנויה על Node.js + Express, עם Prisma ORM מול מסד נתונים MySQL ותצוגה ב-EJS.

## דרישות מקדימות

- [Node.js](https://nodejs.org/) (גרסה 18 ומעלה)
- [MySQL](https://dev.mysql.com/downloads/) (מותקן ופועל מקומית או נגיש מרחוק)
- npm (מגיע יחד עם Node.js)

## התקנה

1. **שכפול הריפוזיטורי**
   ```bash
   git clone <repo-url>
   cd ESN
   ```

2. **התקנת תלויות**
   ```bash
   npm install
   ```

3. **יצירת קובץ `.env`** בתיקיית הפרויקט הראשית, עם המשתנים הבאים:
   ```env
   DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/esn"
   PORT=8080
   ```
   - יש להחליף את `USER`, `PASSWORD` ו-`esn` בהתאם להגדרות ה-MySQL שלך.
   - יש לוודא שמסד הנתונים (במקרה הזה `esn`) קיים, או ש-Prisma יורשה ליצור אותו.

4. **הרצת מיגרציות Prisma** (יצירת הטבלאות במסד הנתונים):
   ```bash
   npx prisma migrate deploy
   ```
   או, בסביבת פיתוח, ליצירת מיגרציה חדשה:
   ```bash
   npx prisma migrate dev
   ```

5. **יצירת ה-Prisma Client**:
   ```bash
   npx prisma generate
   ```

## הפעלה

### מצב פיתוח (עם רענון אוטומטי)
```bash
npm run dev
```

### מצב פרודקשן
```bash
npm start
```

לאחר ההפעלה, השרת יאזין בכתובת:
```
http://localhost:8080
```

ניתן לבדוק שהשרת חי בגישה ל:
```
http://localhost:8080/alive
```

## מבנה הפרויקט

```
ESN/
├── prisma/
│   ├── migrations/         # מיגרציות של מסד הנתונים
│   └── schema.prisma       # סכמת מסד הנתונים
├── public/                 # קבצים סטטיים (JS, תמונות)
├── routes/
│   └── tasks.js            # נתיבי API למשימות
├── views/
│   └── index.ejs           # תבנית הדף הראשי
├── prismaClient.js         # מופע Prisma Client
├── server.js               # נקודת הכניסה של האפליקציה
└── package.json
```

## ה-API

| Method | Route               | תיאור                                  |
|--------|---------------------|----------------------------------------|
| GET    | `/`                 | מציג את דף הבית עם רשימת המשימות       |
| GET    | `/alive`            | בדיקת חיים של השרת                     |
| POST   | `/tasks`            | יוצר משימה חדשה (`{ title }` ב-body)   |
| POST   | `/tasks/:id/toggle` | מחליף סטטוס הושלם/לא הושלם של משימה    |
| PUT    | `/tasks/:id`        | מעדכן את כותרת המשימה                  |
| DELETE | `/tasks/:id`        | מוחק משימה                             |
