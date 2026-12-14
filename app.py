# ==============================================================================
# ឯកសារ៖ app.py (Server ភាសា Python - Flask សម្រាប់ដំណើរការគេហទំព័រ)
# របៀបដំឡើង៖ pip install flask
# របៀបរត់៖ python app.py
# ==============================================================================

from flask import Flask, send_file, request, jsonify
import datetime, json, os
ADMIN_EMAIL = os.getenv("ADMIN_EMAIL", "admin@khmermart.com")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "admin1234")
DATA_FILE = "users_activity.json"
app = Flask(__name__)


# គណនីគោលរបស់ Admin សម្រាប់ចូលមើលផ្ទាំងគ្រប់គ្រង

def load_users_data():
    """អានទិន្នន័យអ្នកប្រើប្រាស់ និងទំនិញដែលបានជ្រើសរើសពីឯកសារ JSON។"""
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    return {}


def save_users_data(data):
    """រក្សាទុកទិន្នន័យអ្នកប្រើប្រាស់ចូលទៅក្នុងឯកសារ JSON។"""
    with open(DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


@app.route('/')
def home():
    """បង្ហាញទំព័រហាងលក់ទំនិញ ២៥ មុខ (index.html)។"""
    return send_file('index.html')


@app.route('/api/login', methods=['POST'])
def unified_login():
    """ផ្ទៀងផ្ទាត់ Email និង Password សម្រាប់ទាំង Admin និង អតិថិជន។"""
    payload = request.get_json(silent=True) or {}
    email = str(payload.get('email', '')).strip().lower()
    password = str(payload.get('password', '')).strip()

    if not email or not password:
        return jsonify({"status": "error", "message": "សូមបញ្ចូល Email និង Password!"}), 400

    if email == ADMIN_EMAIL and password == ADMIN_PASSWORD:
        return jsonify({
            "status": "success",
            "role": "admin",
            "email": email,
            "message": "ចូលគណនី Admin ជោគជ័យ!"
        })

    users_db = load_users_data()
    if email in users_db and users_db[email].get('password') != password:
        return jsonify({"status": "error", "message": "ពាក្យសម្ងាត់មិនត្រឹមត្រូវ!"}), 401

    if email not in users_db:
        users_db[email] = {
            "email": email,
            "password": password,
            "first_seen": datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "cart_items": [],
            "completed_orders": []
        }
    users_db[email]["last_active"] = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    save_users_data(users_db)

    return jsonify({
        "status": "success",
        "role": "customer",
        "email": email,
        "cart_items": users_db[email]["cart_items"]
    })


@app.route('/api/track-cart', methods=['POST'])
def track_cart():
    """កត់ត្រាទំនិញដែលអតិថិជនដាក់ចូលកន្ត្រកតាម Email នីមួយៗ។"""
    payload = request.get_json(silent=True) or {}
    email = str(payload.get('email', '')).strip().lower()
    cart_items = payload.get('cart', [])

    users_db = load_users_data()
    if email in users_db:
        users_db[email]["last_active"] = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        users_db[email]["cart_items"] = cart_items
        save_users_data(users_db)

    return jsonify({"status": "success", "message": "បានរក្សាទុកទិន្នន័យកន្ត្រក!"})


@app.route('/api/admin/users', methods=['GET'])
def get_admin_users():
    """ផ្តល់បញ្ជី Email និងទំនិញទាំងអស់សម្រាប់ផ្ទាំង Admin។"""
    return jsonify(load_users_data())
return jsonify(load_users_data())

if __name__ == '__main__':
    print("Server កំពុងដំណើរការនៅ៖ http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=True)
