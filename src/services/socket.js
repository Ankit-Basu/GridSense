import { io } from 'socket.io-client'

const socketUrl = import.meta.env.VITE_SOCKET_URL || import.meta.env.REACT_APP_SOCKET_URL || window.location.origin
const socket = io(socketUrl, { autoConnect: false })

export default socket