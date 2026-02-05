// --- FAQ Accordion 功能 ---
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
  question.addEventListener('click', () => {
    // 1. 找到外層的 .faq-item
    const faqItem = question.parentElement;
    
    // 2. 切換 active class
    faqItem.classList.toggle('active');
    
    // (選用功能) 如果希望「點開一個、自動關閉其他」，請把下面這段註解打開：
    /*
    document.querySelectorAll('.faq-item').forEach(item => {
      if (item !== faqItem) {
        item.classList.remove('active');
      }
    });
    */
  });
});


// ---
const hamMenuBtn = document.querySelector('.header__main-ham-menu-cont')
const smallMenu = document.querySelector('.header__sm-menu')
const headerHamMenuBtn = document.querySelector('.header__main-ham-menu')
const headerHamMenuCloseBtn = document.querySelector(
  '.header__main-ham-menu-close'
)
const headerSmallMenuLinks = document.querySelectorAll('.header__sm-menu-link')

hamMenuBtn.addEventListener('click', () => {
  if (smallMenu.classList.contains('header__sm-menu--active')) {
    smallMenu.classList.remove('header__sm-menu--active')
  } else {
    smallMenu.classList.add('header__sm-menu--active')
  }
  if (headerHamMenuBtn.classList.contains('d-none')) {
    headerHamMenuBtn.classList.remove('d-none')
    headerHamMenuCloseBtn.classList.add('d-none')
  } else {
    headerHamMenuBtn.classList.add('d-none')
    headerHamMenuCloseBtn.classList.remove('d-none')
  }
})

for (let i = 0; i < headerSmallMenuLinks.length; i++) {
  headerSmallMenuLinks[i].addEventListener('click', () => {
    smallMenu.classList.remove('header__sm-menu--active')
    headerHamMenuBtn.classList.remove('d-none')
    headerHamMenuCloseBtn.classList.add('d-none')
  })
}

// ---
const headerLogoConatiner = document.querySelector('.header__logo-container')

headerLogoConatiner.addEventListener('click', () => {
  location.href = 'index.html'
})

// --- 貼在 index.js 最下方 ---

// 1. 抓取 HTML 元素
const contactForm = document.querySelector('.contact__form')
const successModal = document.getElementById('success-modal')
const closeModalBtn = document.getElementById('close-modal-btn')

// 2. 監聽表單送出事件
if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    // 【關鍵步驟】阻止瀏覽器原本的「換頁」行為
    event.preventDefault()

    // 準備要傳送的資料
    const formData = new FormData(contactForm)

    // 使用 Fetch API 在背景發送資料給 Formspree
    fetch(contactForm.action, {
      method: 'POST',
      body: formData,
      headers: {
        Accept: 'application/json', // 告訴 Formspree 我們要 JSON，不要轉址
      },
    })
      .then((response) => {
        if (response.ok) {
          // A. 發送成功：顯示彈窗
          if (successModal) {
            successModal.classList.add('active')
          }
          // 清空表單
          contactForm.reset()
        } else {
          // B. 發送失敗
          alert('哎呀！發送失敗，請稍後再試。')
        }
      })
      .catch((error) => {
        alert('發生錯誤，請檢查網路連線。')
      })
  })
}

// 3. 點擊按鈕關閉彈窗
if (closeModalBtn) {
  closeModalBtn.addEventListener('click', () => {
    successModal.classList.remove('active')
  })
}

// 4. 點擊遮罩背景也能關閉
if (successModal) {
  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      successModal.classList.remove('active')
    }
  })
}
