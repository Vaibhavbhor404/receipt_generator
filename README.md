# 💰 Daily Expense Tracker

A desktop-based **Daily Expense Tracker** built using **Python**, **Tkinter**, and **MySQL**. The application helps users record daily expenses, view expenses by date, generate daily totals, and send expense reports via email.

---

## 📌 Features

- 🔐 Password-protected login system
- 📝 Add daily expenses with:
  - Category
  - Amount
  - Notes
- 📅 Filter expenses by date
- 💵 Automatic daily expense total calculation
- 📧 Send HTML-formatted expense reports via Gmail
- 🔑 OTP-based password recovery through email
- 🎨 Modern and user-friendly Tkinter interface
- 💾 MySQL database for secure data storage

---

## 🛠️ Technologies Used

- Python 3.x
- Tkinter
- MySQL
- mysql-connector-python
- SMTP (Gmail)
- HTML Email Templates

---

## 📂 Project Structure

```
ExpenseTracker/
│
├── expense_tracker.py
├── README.md
└── requirements.txt
```

---

## 📦 Required Python Modules

Install the required packages using:

```bash
pip install mysql-connector-python
```

The following modules are used:

- tkinter
- mysql.connector
- smtplib
- email.mime.text
- datetime
- random

---

## 🗄️ Database Setup

Create a MySQL database named:

```sql
expenses_db
```

The application automatically creates the required tables when it starts.

Required tables:

- expenses
- email_config
- passworddb

---

## ⚙️ Configure MySQL

Update the database credentials in the project:

```python
host="localhost"
user="root"
password="YOUR_PASSWORD"
database="expenses_db"
```

---

## 📧 Gmail Configuration

To enable email reports and OTP verification:

1. Enable **2-Step Verification** on your Gmail account.
2. Generate a **Google App Password**.
3. Open the application.
4. Click **Set Email**.
5. Enter:
   - Receiver Email
   - Sender Gmail Address
   - Gmail App Password

---

## ▶️ How to Run

Clone the repository:

```bash
git clone https://github.com/yourusername/ExpenseTracker.git
```

Navigate to the project folder:

```bash
cd ExpenseTracker
```

Run the application:

```bash
python expense_tracker.py
```

---

## 📸 Features Overview

- User Registration
- Secure Login
- Forgot Password using OTP
- Add Daily Expenses
- Date-wise Expense History
- Daily Total Calculation
- Email Expense Reports
- Clean GUI Design

---

## 🔒 Security

- Password-protected login
- OTP verification for password reset
- Gmail App Password support
- MySQL-based data storage

---

## 🚀 Future Improvements

- Expense categories with charts
- Monthly and yearly reports
- Export to PDF and Excel
- User accounts with multiple profiles
- Search and filter expenses
- Dark mode
- Cloud database support

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Open a Pull Request.

---

## 📜 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Vaibhav**

Python Developer | MCA Student

If you found this project helpful, consider giving it a ⭐ on GitHub.
