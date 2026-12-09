
let sendButton         = document.querySelector('.send')
let cencelButton       = document.querySelector('.cencel')

let bookingTitle       = document.querySelector(".booking-title").textContent
let customerName       = document.getElementById("name")
let phone              = document.getElementById("phone")
let address            = document.getElementById("address")
let governorate        = document.getElementById("governorate")
let daysCount          = document.getElementById("days-count")
let hotelName          = document.getElementById("hotel-name")
let hotelLocation      = document.getElementById("hotel-location")
let hotelLevel         = document.getElementById("hotel-level")
let hotelLocationHaram = document.getElementById("hotel-location-from-haram")
let roomType           = document.getElementById("room-type")
let priceGreaterThan   = document.getElementById("price-greater_than")
let priceLessThan      = document.getElementById("price-less_than")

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
  تاريخ الحجز : ${date()}
  عدد الأيام : ${parseInt(daysCount.value) + ' يوم'}
  اسم الفندق أو ما يماثله : ${hotelName.value}
  مكان الفندق : ${hotelLocation.textContent.trim()}
  مستوى الفندق : ${hotelLevel.textContent.trim()}
  موقع الفندق من الحرم : ${hotelLocationHaram.textContent.trim()}
  نوع الغرفة : ${roomType.textContent.trim()}
  سعر الغرفة
  أكبر من : ${priceGreaterThan.value} ريال
  وأقل من : ${priceLessThan.value} ريال`.trim())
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
  daysCount.value = ''
  hotelName.value = ''
  hotelLocation.textContent = '*حدد مكان الفندق'
  hotelLevel.textContent = '*حدد مستوى الفندق'
  hotelLocationHaram.textContent = '*حدد موقع الفندق'
  roomType.textContent = '*حدد نوع الغرفة'
  priceGreaterThan.value = ''
  priceLessThan.value = ''
})