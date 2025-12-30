from flask import Flask
from flask_socketio import SocketIO
from flask_socketio import send, emit
from flask_socketio import join_room, leave_room

app = Flask(__name__)
app.config['SECRET_KEY'] = 'secret!'
socketio = SocketIO(app, cors_allowed_origins="*", engineio_logger=True)

@socketio.on('send_message')
def handle_message(data):
    print(f'in room {data['room']} received message {data['message']} sent by {data['user']}')
    emit('recieve_message', data, to=data['room'])

@socketio.on('join')
def on_join(data):
    username = data['username']
    room = data['room']
    join_room(room)
    print(username + ' has entered room: ' + room)
    send(username + ' has entered room.', to=room )

@socketio.on('leave')
def on_leave(data):
    username = data['username']
    room = data['room']
    leave_room(room)
    send(username + ' has left room.', to=room )

# @socketio.on('connect')
# def test_connect(auth):
#     emit('my response', {'data': 'Connected'})

if __name__ == '__main__':
    socketio.run(app)