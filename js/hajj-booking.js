
let sendButton      = document.querySelector('.send')
let cencelButton    = document.querySelector('.cencel')

let bookingTitle    = document.querySelector(".booking-title").textContent
let customerName    = document.getElementById("name")
let phone           = document.getElementById("phone")
let address         = document.getElementById("address")
let governorate     = document.getElementById("governorate")
let tripName        = document.getElementById("trip-name")
let msg             = document.getElementById("msg")

// meals
let meals        = document.getElementsByName("meals")
let mealsChecked = document.getElementById("meals-no").nextElementSibling.textContent.trim()

function checkRadio(nameAttr, updateCallback) {
  nameAttr.forEach(selected => {
    selected.addEventListener('change', (e) => {
      nameAttr.forEach( uncheck => { 
        uncheck.removeAttribute('checked')
      })
      e.target.setAttribute('checked', '')
      updateCallback( e.target.nextElementSibling.textContent.trim() )
    })
  })
}

checkRadio(meals, (newValue) => { mealsChecked = newValue }) // meals

let options = document.querySelectorAll('.dropdown-item')

options.forEach( option => {
  option.addEventListener('click', e => {
    let select = e.target.parentElement.parentElement.querySelector('.select')
    select.textContent = e.target.textContent.trim()
  })
})

sendButton.addEventListener("click", () => {

  let whatsURL = 'https://wa.me/201150337383?text=' + encodeURIComponent(`${bookingTitle}
  الاسم : ${customerName.value}
  الموبايل : ${phone.value}
  العنوان : ${address.value}
  المحافظة : ${governorate.value}
  نوح الحج : ${tripName.textContent.trim()}
  هل قمت بالحج من قبل ؟ : ${mealsChecked}
  رسالة / استفسار : ${msg.value}`.trim())
  window.open(whatsURL, "_blank", "noopener,noreferrer")
    
})


cencelButton.addEventListener("click", () => {
  customerName.value = ''
  phone.value = ''
  address.value = ''
  governorate.value = ''
  tripName.textContent = '*حدد نوع الحـج'
  msg.value = ''
})