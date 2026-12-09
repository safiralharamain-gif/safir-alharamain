
let sendButton      = document.querySelector('.send')
let cencelButton    = document.querySelector('.cencel')

let bookingTitle    = document.querySelector(".booking-title").textContent
let customerName    = document.getElementById("name")
let phone           = document.getElementById("phone")
let address         = document.getElementById("address")
let governorate     = document.getElementById("governorate")
let passengersCount = document.getElementById("passengers-count")
let airlineCo       = document.getElementById("airline-co")
let fromAirport     = document.getElementById("from-airport")
let toAirport       = document.getElementById("to-airport")
let flightClass     = document.querySelector(".booking-form .select")

// departure type
let departureType = document.getElementsByName("departure-type")
let checked       = document.getElementById("one-way").nextElementSibling.textContent.trim()


function checkRadio(nameAttr, updateCallback) {
  nameAttr.forEach(selected => {
    selected.addEventListener('change', (e) => {
      nameAttr.forEach( uncheck => { 
        uncheck.removeAttribute('checked')
      })
      e.target.setAttribute('checked', '')
      updateCallback(e.target.nextElementSibling.textContent.trim())
      tripDate()
    })
  })
}

checkRadio(departureType, (newValue) => { checked = newValue })

let defaultChecked  = document.getElementById("one-way")
let going           = document.querySelector('.going')
let goingAndReturn  = document.querySelector('.going-return')

function tripDate() {
  if (defaultChecked.hasAttribute('checked')) {
    going.classList.remove('hidden')
    goingAndReturn.classList.add('hidden')
  } else {
    going.classList.add('hidden')
    goingAndReturn.classList.remove('hidden')
  }
}

// going only date
let goingOnly_Day   = document.querySelector(".going-only-day")
let goingOnly_Month = document.querySelector(".going-only-month")
let goingOnly_Year  = document.querySelector(".going-only-year")

// going and return date
let going_Day   = document.querySelector(".going-day")
let going_Month = document.querySelector(".going-month")
let going_Year  = document.querySelector(".going-year")

let return_Day   = document.querySelector(".return-day")
let return_Month = document.querySelector(".return-month")
let return_Year  = document.querySelector(".return-year")

let currentYear  = new Date().getFullYear()

goingOnly_Year.value = currentYear || goingOnly_Year.value
going_Year.value     = currentYear || going_Year.value
return_Year.value    = currentYear || return_Year.value

function date(day, month, year) {
  let fullDate = day.value + ' / ' + month.value + ' / ' + year.value
  return fullDate
}

sendButton.addEventListener("click", () => {
  if (checked == 'ذهاب فقط') {
    let whatsURL = 'https://wa.me/201150337383?text=' + encodeURIComponent(`${bookingTitle}
    الاسم : ${customerName.value}
    الموبايل : ${phone.value}
    العنوان : ${address.value}
    المحافظة : ${governorate.value}
    عدد الأفراد : ${passengersCount.value}
    شركة الطيران : ${airlineCo.value}
    الدرجة : ${flightClass.textContent.trim()}
    من مطار : ${fromAirport.value}
    إلى مطار : ${toAirport.value}
    ${checked}
    تاريخ الذهاب : ${date(goingOnly_Day, goingOnly_Month, goingOnly_Year)}`.trim())
    window.open(whatsURL, "_blank", "noopener,noreferrer")
  } else {
    let whatsURL = 'https://wa.me/201150337383?text=' + encodeURIComponent(`${bookingTitle}
    الاسم : ${customerName.value}
    الموبايل : ${phone.value}
    العنوان : ${address.value}
    المحافظة : ${governorate.value}
    عدد الأفراد : ${passengersCount.value}
    شركة الطيران : ${airlineCo.value}
    الدرجة : ${flightClass.textContent.trim()}
    من مطار : ${fromAirport.value}
    إلى مطار : ${toAirport.value}
    ${checked}
    تاريخ الذهاب : ${date(going_Day, going_Month, going_Year)}
    تاريخ العودة : ${date(return_Day, return_Month, return_Year)}`.trim())
    window.open(whatsURL, "_blank", "noopener,noreferrer")
  }
})

cencelButton.addEventListener("click", () => {
  customerName.value = ''
  phone.value = ''
  address.value = ''
  governorate.value = ''
  passengersCount.value = ''
  airlineCo.value = ''
  flightClass.textContent = 'الإقتصادية'
  fromAirport.value = ''
  goingOnly_Day.value = ''
  goingOnly_Month.value = ''
  goingOnly_Year.value = currentYear
  going_Day.value = ''
  going_Month.value = ''
  going_Year.value = currentYear
  return_Day.value = ''
  return_Month.value = ''
  return_Year.value = currentYear
})