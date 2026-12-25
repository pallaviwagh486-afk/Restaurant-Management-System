import mysql.connector


def get_connection():

    connection = mysql.connector.connect(
        host="localhost",
        user="root",
        password="Pallavi@123",
        database="restaurant_db"
    )

    return connection