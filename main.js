
    const togglebtn = document.querySelector('.toggle')
    const togglebtnicon = document.querySelector('.toggle i')
    const dropdownmenu = document.querySelector('.dropdown')

    togglebtn.onclick = function(){
        dropdownmenu.classList.toggle('open')
        const isOpen = dropdownmenu.classList.contains('open')
        togglebtnicon.classList= isOpen
        ? 'fa-solid fa-xmark'
        : 'fa-solid fa-bars'
    }



/
document.addEventListener('DOMContentLoaded', function () {
    
  // Razorpay API KEY
  const RAZORPAY_KEY_ID = 'rzp_live_NXEQz4Mk51UmZX';

  const paymentModalOverlay = document.getElementById('paymentModalOverlay');
  const cancelPaymentBtn = document.getElementById('cancelPaymentBtn');
  const payUnlockBtn = document.getElementById('payUnlockBtn');
  const paymentErrorMsg = document.getElementById('paymentErrorMsg');
  
  let targetSemesterToOpen = null;

  function showSemesterContent(i) {
    const pyqSection = document.querySelector('.pyq');
    const indexSection = document.querySelector('.index');
    if (pyqSection) pyqSection.classList.remove('hide');
    if (indexSection) indexSection.classList.add('hide');

    for (let j = 1; j <= 8; j++) {
      const containerDiv = document.querySelector(`.container-${j}`);
      if (containerDiv) containerDiv.classList.add('hide');
    }

    const targetContainer = document.querySelector(`.container-${i}`);
    if (targetContainer) targetContainer.classList.remove('hide');
  }

  for (let i = 1; i <= 8; i++) {
    const semesterDiv = document.querySelector(`.Semester-${i}`);
    
    if (semesterDiv) {
      semesterDiv.addEventListener('click', function () {
        // Check if unlocked
        const isUnlocked = localStorage.getItem('codeclutch_unlocked') === 'true';
        if (isUnlocked) {
          showSemesterContent(i);
          return;
        }

        // Track clicks
        let clickCount = parseInt(localStorage.getItem('semester_click_count')) || 0;
        
        if (clickCount < 3) {
          clickCount++;
          localStorage.setItem('semester_click_count', clickCount);
          showSemesterContent(i);
        } else {
          // Limit reached, show modal
          targetSemesterToOpen = i;
          paymentErrorMsg.style.display = 'none';
          paymentModalOverlay.classList.add('show');
        }
      });
    }
  }

  if (cancelPaymentBtn) {
    cancelPaymentBtn.addEventListener('click', () => {
      paymentModalOverlay.classList.remove('show');
    });
  }

  if (payUnlockBtn) {
    payUnlockBtn.addEventListener('click', () => {
      const options = {
        key: RAZORPAY_KEY_ID,
        amount: 1000, // 10 INR in paise
        currency: "INR",
        name: "CODE Clutch",
        description: "Unlock all semesters",
        handler: function (response) {
          if (response.razorpay_payment_id) {
            // Payment success
            localStorage.setItem('codeclutch_unlocked', 'true');
            paymentModalOverlay.classList.remove('show');
            if (targetSemesterToOpen !== null) {
              showSemesterContent(targetSemesterToOpen);
              targetSemesterToOpen = null;
            } else {
              showToast("Content unlocked successfully!");
            }
          }
        },
        theme: {
          color: "#ffbc00"
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response) {
        paymentErrorMsg.style.display = 'block';
      });
      rzp.open();
    });
  }
});
  
  


function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message; 
    toast.style.display = 'block'; 
    setTimeout(() => {
        toast.style.display = 'none'; 
    }, 3000); 
}


document.querySelectorAll('.myDiv').forEach(div => {
    div.addEventListener('click', function () {
        showToast('COMING SOON ✨!!!! ');
    });
});




const scrollBtn = document.getElementById("scrollButton");
if (scrollBtn) {
  scrollBtn.addEventListener("click", function() {
    document.getElementById("about").scrollIntoView({
      behavior: "smooth"
    });
  });
}

// --- Chatbot Functional Logic ---
const chatbotToggler = document.querySelector('.chatbot-toggler');
const chatBox = document.getElementById('chatBox');
const optionBtns = document.querySelectorAll('.option-btn');

if (chatbotToggler) {
    chatbotToggler.addEventListener('click', () => {
        document.body.classList.toggle('show-chatbot');
    });
}

// Predefined FAQ Responses based on option keys
const faqResponses = {
    'about': 'This is CodeClutch, your one-stop platform for developer notes, previous year questions, and answers!',
    'usage': 'You can explore developer roadmaps, previous year question papers, and download our app for easy access to all study materials.',
    'contact': `If your issue is still not resolved, please contact us via email.<br><br><a href="mailto:arpitmaurya956@gmail.com" class="support-link" target="_blank"><i class="fa-solid fa-envelope"></i> Email Support</a>`
};

// Create a chat list element
function createChatElement(message, className) {
    const chatDiv = document.createElement('div');
    chatDiv.classList.add('chat', className);
    let chatContent = className === 'user' ? `<p></p>` : `<p></p>`;
    chatDiv.innerHTML = chatContent;
    chatDiv.querySelector('p').innerHTML = message;
    return chatDiv;
}

// Handle Option Click
if (optionBtns) {
    optionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const userMessage = btn.innerText;
            const type = btn.getAttribute('data-type');
            
            // Append User Message to Chatbox
            chatBox.appendChild(createChatElement(userMessage, 'user'));
            chatBox.scrollTo(0, chatBox.scrollHeight);

            // Simulate Bot typing delay
            setTimeout(() => {
                const botReply = faqResponses[type] || faqResponses['contact'];
                chatBox.appendChild(createChatElement(botReply, 'bot'));
                chatBox.scrollTo(0, chatBox.scrollHeight);
            }, 600);
        });
    });
}
  