from flask import Flask, render_template, jsonify
from database import get_connection


app = Flask(__name__)


@app.route("/")
def home():

    return render_template("index.html")


@app.route("/api/menu")
def get_menu():

    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    cursor.execute("SELECT * FROM menu")

    menu = cursor.fetchall()

    cursor.close()
    connection.close()

    return jsonify(menu)


if __name__ == "__main__":
    app.run(debug=True)