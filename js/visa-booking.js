
let sendButton      = document.querySelector('.send')
let cencelButton    = document.querySelector('.cencel')

let bookingTitle    = document.querySelector(".booking-title").textContent
let customerName    = document.getElementById("name")
let phone           = document.getElementById("phone")
let address         = document.getElementById("address")
let governorate     = document.getElementById("governorate")
let countryVisa     = document.querySelector(".booking-form .select-country")
let visaType        = document.querySelector(".booking-form .select-type")
let visaDuration    = document.querySelector(".booking-form .select-duration")

sendButton.addEventListener("click", () => {
  
  let whatsURL = 'https://wa.me/201150337383?text=' + encodeURIComponent(`${bookingTitle}
  الاسم : ${customerName.value}
  الموبايل : ${phone.value}
  العنوان : ${address.value}
  المحافظة : ${governorate.value}
  تأشيرة دولة : ${countryVisa.textContent.trim()}
  نوع التأشيرة : ${visaType.textContent.trim()}
  مدة التأشيرة : ${visaDuration.textContent.trim()}`.trim())
  window.open(whatsURL, "_blank", "noopener,noreferrer")
  
})

cencelButton.addEventListener("click", () => {
  customerName.value = ''
  phone.value = ''
  address.value = ''
  governorate.value = ''
  countryVisa.textContent = '*حدد اسم الدولة'
  visaType.textContent = '*حدد نوع التأشيرة'
  visaDuration.textContent = '*حدد مدة التأشيرة'
})