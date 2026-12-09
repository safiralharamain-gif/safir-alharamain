
let sendButton      = document.querySelector('.send')
let cencelButton    = document.querySelector('.cencel')

let bookingTitle    = document.querySelector(".booking-title").textContent
let customerName    = document.getElementById("name")
let phone           = document.getElementById("phone")
let address         = document.getElementById("address")
let governorate     = document.getElementById("governorate")
let serviceType     = document.querySelector(".booking-form .service-type")

let day             = document.querySelector(".day")
let month           = document.querySelector(".month")
let year            = document.querySelector(".year")

let currentYear = new Date().getFullYear()
year.value = currentYear || year.value

function date() {
  let fullDate = day.value + ' / ' + month.value + ' / ' + year.value
  return fullDate
}

sendButton.addEventListener("click", () => {

  let whatsURL = 'https://wa.me/201150337383?text=' + encodeURIComponent(`${bookingTitle}
  الاسم : ${customerName.value}
  الموبايل : ${phone.value}
  العنوان : ${address.value}
  المحافظة : ${governorate.value}
  نوع الخدمة : ${serviceType.textContent.trim()}
  تاريخ السفر : ${date()}`.trim())
  window.open(whatsURL, "_blank", "noopener,noreferrer")
  
})

cencelButton.addEventListener("click", () => {
  customerName.value = ''
  phone.value = ''
  address.value = ''
  governorate.value = ''
  day.value = ''
  month.value = ''
  year.value = currentYear
  serviceType.textContent = '*حدد نوع الخدمة'
})
