from flask import Flask, request, jsonify
from flask_cors import CORS

from database import db, bcrypt
from models import User, History

from services.gemini_service import (
    summarize_code,
    generate_documentation,
    generate_readme
)
import traceback

app = Flask(__name__)
CORS(app)

# ==========================
# DATABASE CONFIG
# ==========================

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///app.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)
bcrypt.init_app(app)

with app.app_context():
    db.create_all()


@app.route("/")
def home():
    return jsonify({
        "message": "Backend Running 🚀"
    })

@app.route("/register", methods=["POST"])
def register():

    try:
        data = request.get_json()

        name = data.get("name")
        email = data.get("email")
        password = data.get("password")

        if not name or not email or not password:
            return jsonify({
                "error": "All fields are required"
            }), 400

        existing_user = User.query.filter_by(email=email).first()

        if existing_user:
            return jsonify({
                "error": "Email already exists"
            }), 400

        hashed_password = bcrypt.generate_password_hash(password).decode("utf-8")

        new_user = User(
            name=name,
            email=email,
            password=hashed_password
        )

        db.session.add(new_user)
        db.session.commit()

        return jsonify({
            "message": "Registration Successful"
        })

    except Exception as e:
        traceback.print_exc()

        return jsonify({
            "error": str(e)
        }), 500
    
@app.route("/login", methods=["POST"])
def login():

    try:
        data = request.get_json()

        email = data.get("email", "")
        password = data.get("password", "")

        if not email or not password:
            return jsonify({
                "error": "Email and Password required"
            }), 400

        user = User.query.filter_by(email=email).first()

        if not user:
            return jsonify({
                "error": "User not found"
            }), 401

        if not bcrypt.check_password_hash(user.password, password):
            return jsonify({
                "error": "Incorrect password"
            }), 401

        return jsonify({
        "message": "Login Successful",
        "id": user.id,
        "name": user.name,
        "email": user.email
    })

    except Exception as e:
        traceback.print_exc()

        return jsonify({
            "error": str(e)
        }), 500
    
# =========================
# SAVE HISTORY
# =========================
@app.route("/save-history", methods=["POST"])
def save_history():

    try:
        data = request.get_json()
        print(data)

        history = History(
            user_id=data["user_id"],
            filename=data["filename"],
            language=data["language"],
            summary=data.get("summary"),
            documentation=data.get("documentation"),
            readme=data.get("readme")
        )

        db.session.add(history)
        db.session.commit()

        return jsonify({
            "message": "History Saved Successfully"
        })

    except Exception as e:
        import traceback
        traceback.print_exc()

        return jsonify({
            "error": str(e)
        }), 500

# =========================
# SUMMARY
# =========================
@app.route("/summarize", methods=["POST"])
def summarize():
    try:
        data = request.get_json()

        if not data:
            return jsonify({
                "error": "No JSON data received"
            }), 400

        code = data.get("code", "")

        if not code:
            return jsonify({
                "error": "No code provided"
            }), 400

        summary = summarize_code(code)

        return jsonify({
            "summary": summary
        })

    except Exception as e:
        traceback.print_exc()

        return jsonify({
            "error": str(e)
        }), 500


# =========================
# DOCUMENTATION
# =========================
@app.route("/documentation", methods=["POST"])
def documentation():

    try:
        data = request.get_json()

        code = data.get("code", "")

        if not code:
            return jsonify({
                "error": "No code provided"
            }), 400

        docs = generate_documentation(code)

        return jsonify({
            "documentation": docs
        })

    except Exception as e:
        traceback.print_exc()

        return jsonify({
            "error": str(e)
        }), 500


# =========================
# README
# =========================
@app.route("/readme", methods=["POST"])
def readme():

    try:
        data = request.get_json()

        code = data.get("code", "")

        if not code:
            return jsonify({
                "error": "No code provided"
            }), 400

        result = generate_readme(code)

        return jsonify({
            "readme": result
        })

    except Exception as e:
        traceback.print_exc()

        return jsonify({
            "error": str(e)
        }), 500
    
@app.route("/history/<int:user_id>", methods=["GET"])
def get_history(user_id):

    try:
        records = History.query.filter_by(user_id=user_id)\
                               .order_by(History.created_at.desc())\
                               .all()

        result = []

        for item in records:
            result.append({
                "id": item.id,
                "filename": item.filename,
                "language": item.language,
                "summary": item.summary,
                "documentation": item.documentation,
                "readme": item.readme,
                "created_at": str(item.created_at)
            })

        return jsonify(result)

    except Exception as e:
        traceback.print_exc()
        return jsonify({
            "error": str(e)
        }), 500


# =========================
# RUN APP
# =========================
if __name__ == "__main__":
    app.run(debug=True, port=5001)