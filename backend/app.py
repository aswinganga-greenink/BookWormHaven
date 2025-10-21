from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash

import os

# Initialize the Flask application
app = Flask(__name__)
CORS(app)

# --- DATABASE CONFIGURATION ---
db_user = 'root'
db_password = 'root'
db_host = 'localhost'
db_name = 'bookworm_haven'

# app.config['SQLALCHEMY_DATABASE_URI'] = f'mysql+pymysql://{db_user}:{db_password}@{db_host}/{db_name}'
# app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

database_url = os.environ.get('DATABASE_URL')
# The next two lines are the fix:
if database_url and database_url.startswith("mysql://"):
    database_url = database_url.replace("mysql://", "mysql+pymysql://", 1)

app.config['SQLALCHEMY_DATABASE_URI'] = database_url

app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize the database object
db = SQLAlchemy(app)


# --- DATABASE MODELS ---

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    full_name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)

    def __repr__(self):
        return f'<User {self.email}>'

class Book(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    author = db.Column(db.String(200), nullable=False)
    isbn = db.Column(db.String(13), unique=True, nullable=True)
    genre = db.Column(db.String(50), nullable=False)
    description = db.Column(db.Text, nullable=True)

    def __repr__(self):
        return f'<Book {self.title}>'


class UserBook(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    book_id = db.Column(db.Integer, db.ForeignKey('book.id'), nullable=False)
    status = db.Column(db.String(50), nullable=False, default='reserved')


# --- API ROUTES ---

@app.route('/register', methods=['POST'])
def register_user():
    data = request.get_json()

    # Check if user already exists
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'success': False, 'message': 'Email already registered'}), 409

    hashed_password = generate_password_hash(data['password'], method='pbkdf2:sha256')
    new_user = User(
        full_name=data['fullName'], 
        email=data['email'], 
        password_hash=hashed_password
    )
    
    db.session.add(new_user)
    db.session.commit()
    
    return jsonify({'success': True, 'message': 'Account created successfully!'}), 201

@app.route('/login', methods=['POST'])
def login_user():
    data = request.get_json()
    user = User.query.filter_by(email=data['email']).first()

    if not user or not check_password_hash(user.password_hash, data['password']):
        return jsonify({'success': False, 'message': 'Invalid email or password'}), 401
    
    # In a real app, you would generate a session token (JWT) here
    # For now, we'll just confirm success.
    return jsonify({'success': True, 'message': 'Login successful!'})



@app.route('/books', methods=['GET', 'POST'])
def handle_books():
    if request.method == 'POST':
        # Add a new book
        data = request.get_json()
        new_book = Book(
            title=data['title'],
            author=data['author'],
            isbn=data.get('isbn'), # .get() is safer for optional fields
            genre=data['genre'],
            description=data.get('description')
        )
        db.session.add(new_book)
        db.session.commit()
        return jsonify({'success': True, 'message': 'Book added successfully!'}), 201
    
    else: # GET request
        # Fetch all books
        all_books = Book.query.all()
        books_list = []
        for book in all_books:
            books_list.append({
                'id': book.id,
                'title': book.title,
                'author': book.author,
                'genre': book.genre
            })
        return jsonify(books_list)
    

# ... (after the /books route) ...

@app.route('/my-books', methods=['GET'])
def get_my_books():
    # SIMULATING logged-in user. In a real app, get this from a session token.
    current_user_id = 1 
    
    user_books = UserBook.query.filter_by(user_id=current_user_id).all()
    
    books_by_status = {
        'reserved': [],
        'reading': [],
        'returned': []
    }
    
    for ub in user_books:
        book = Book.query.get(ub.book_id)
        if book:
            book_data = {'id': book.id, 'title': book.title, 'author': book.author, 'genre': book.genre}
            books_by_status[ub.status].append(book_data)
            
    return jsonify(books_by_status)

@app.route('/my-books/reserve/<int:book_id>', methods=['POST'])
def reserve_book(book_id):
    current_user_id = 1 # SIMULATING logged-in user
    
    # Check if already reserved
    existing = UserBook.query.filter_by(user_id=current_user_id, book_id=book_id).first()
    if existing:
        return jsonify({'success': False, 'message': 'Book already in your list'}), 409
        
    new_reservation = UserBook(user_id=current_user_id, book_id=book_id, status='reserved')
    db.session.add(new_reservation)
    db.session.commit()
    
    return jsonify({'success': True, 'message': 'Book reserved!'})

@app.route('/my-books/update/<int:book_id>', methods=['PUT'])
def update_book_status(book_id):
    current_user_id = 1 # SIMULATING logged-in user
    data = request.get_json()
    new_status = data['status']
    
    user_book_entry = UserBook.query.filter_by(user_id=current_user_id, book_id=book_id).first()
    
    if user_book_entry:
        user_book_entry.status = new_status
        db.session.commit()
        return jsonify({'success': True, 'message': 'Status updated!'})
    
    return jsonify({'success': False, 'message': 'Book not found in your list'}), 404

# This allows you to run the app directly
if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)