const boxMessage = document.getElementById('zoneMessages');
const inputMessage = document.getElementById('message');
const btnSend = document.getElementById('btnSend');

const emailLogin = document.querySelector('#login #loginEmail')
const passwordLogin = document.querySelector('#login #loginPassword')
const submitLogin = document.querySelector('#login button[type="submit"]')

const TOKEN = sessionStorage.getItem('TOKEN')
const LOCATION = sessionStorage.getItem('location')
const token = document.querySelector('#token').textContent.split(/\n/)

const socket = io()
let day
const cantNews = 3