from flask import Flask, render_template
from dotenv import load_dotenv
import os
import time

load_dotenv()

app = Flask(__name__)

CAT_API_URL = os.getenv("CAT_API_URL")
PORT = int(os.getenv("PORT", 5000))


@app.route("/")
def home():
    cat_url = f"{CAT_API_URL}/cat?time={int(time.time())}"

    return render_template(
        "index.html",
        cat_url=cat_url
    )


if __name__ == "__main__":
    app.run(debug=True, port=PORT)