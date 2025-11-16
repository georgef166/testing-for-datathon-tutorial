from flask import Flask, jsonify
# Flask is our web framework for building web applications and APIs in Python
# Basically, it provides basic tools for routing & rendering pages, but seperates complex things like db interactions, auth, etc to other libraries that you could integrate if you want to

# Jsonify auto converts Python objects like Dictionaries / Lists -> Into JSON formatted strings, wrapped in a Flask response object
# so that it includes status codes, headers, and body content
# Jsonify automatically sets the HTTP Content-Type header which basically just tells the client how to interpret the JSON data response correctly.

from flask_cors import CORS
# CORS  = Cross-Origin Resource Sharing
# It's a browser security feature that blocks web pages from making requests to a different domain than the one that served the web page.

from google.cloud import bigquery

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes


@app.route("/api/hello") # visit http://127.0.0.1:5000/api/hello
def hello():
    return jsonify({"message" : "Hello from Flask!"})

if __name__ == "__main__":
    app.run(port=5000, debug=True)


@app.route("/api/bigquerytest") # visit http://127.0.0.1:5000/api/bigquerytest
def bigquery_test():
    client = bigquery.Client()
    query = "SELECT 'Hello BigQuery!' as message"
    result = client.query(query).result()
    row = list(result)[0]
    return {"result": row.message}

    # client = bigquery.Client()
    # query = """
    #   SELECT name, gender
    #   FROM `bigquery-public-data.usa_names.usa_1910_2013`
    #   LIMIT 5
    # """
    # rows = client.query(query).result()

    # return {"data": [dict(r) for r in rows]}



# make sure you run below to init Google Cloud credentials
# export GOOGLE_APPLICATION_CREDENTIALS="./keys/service-account.json"