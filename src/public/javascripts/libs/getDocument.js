const boxMessage = document.getElementById('zoneMessages');
const inputMessage = document.getElementById('message');
const btnSend = document.getElementById('btnSend');

const TOKEN = sessionStorage.getItem('TOKEN')
const LOCATION = sessionStorage.getItem('location')
const socket = io()
let day
const cantNews = 3