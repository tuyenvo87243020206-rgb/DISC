const questions = [
    {
        text: "Bạn giải quyết nhanh thế nào cho tôi việc này? Tôi không có thời gian trình bày dông dài đâu, cứ đi thẳng vào vấn đề giúp tôi.",
        type: "D",
        explanation: "Khách hàng nhóm <b>D (Dominance - Thống trị)</b> thường nóng vội, trọng kết quả, đi thẳng vào vấn đề và không có sự kiên nhẫn. Họ muốn bạn phải làm việc nhanh chóng, dứt khoát."
    },
    {
        text: "Chà em ơi, hôm trước chị ghé shop em lựa đồ mà vui quá trời. Bạn nhân viên tư vấn dễ thương, màu váy rực rỡ y như chị thích. Hôm nay chị lại muốn xem thêm váy đi biển nữa.",
        type: "I",
        explanation: "Khách hàng nhóm <b>I (Influence - Ảnh hưởng)</b> rất thân thiện, cởi mở, thích nói chuyện phiếm, và cực kỳ quan tâm đến màu sắc, sự đổi mới, và bị ảnh hưởng bởi những cảm xúc vui vẻ."
    },
    {
        text: "Tôi có đọc qua hợp đồng rồi, tại khoản 2 điều 3 ghi chưa rõ ràng. Bạn gửi cho tôi các tài liệu chứng minh và thông số kỹ thuật chi tiết của thiết bị này trước khi chúng ta ký nhé.",
        type: "C",
        explanation: "Khách hàng nhóm <b>C (Compliance - Tuân thủ)</b> cực kỳ chi tiết, cẩn trọng. Họ luôn cần dữ liệu, số liệu logic cụ thể, các điều khoản văn bản và bằng chứng rõ ràng trước khi hành động."
    },
    {
        text: "Chị xài dịch vụ bên em lâu nay quen rồi nên cũng ngại đổi sang bên khác dù họ có rẻ hơn. Với lại bé nhân viên cũ chăm sóc chị nhiệt tình nên chị chỉ tin mua chỗ em thôi.",
        type: "S",
        explanation: "Khách hàng nhóm <b>S (Steadiness - Kiên định)</b> đề cao sự an toàn, quen thuộc và trung thành. Họ ra quyết định phần lớn dựa vào mối quan hệ chân thành và không thích rủi ro thay đổi."
    },
    {
        text: "Thôi bỏ qua mấy phần hoa mỹ đi. Giải pháp này giúp công ty tôi tăng doanh thu lên bao nhiêu % trong quý tới? ROI tính trong bao lâu thì thu hồi vốn?",
        type: "D",
        explanation: "Đây là dấu hiệu rõ ràng của nhóm <b>D</b>: Tập trung mạnh mẽ vào kết quả, mục tiêu, chỉ số hiệu quả kinh tế (ROI) và giao tiếp rất dứt khoát."
    },
    {
        text: "Các bạn làm việc sai quy trình rồi. Hệ thống báo lỗi này là do các bạn không đối soát theo đúng bước 4 trong quy định. Yêu cầu làm đúng cam kết chất lượng.",
        type: "C",
        explanation: "Nhóm <b>C</b> rất rành rọt về quy trình và luật lệ. Họ đánh giá chất lượng dựa trên sự đúng đắn, chính xác và tuân thủ các bước như đã cam kết văn bản."
    },
    {
        text: "Em coi có bộ nào đẹp đẹp giới thiệu chị với, chị thấy nhỏ bạn chị cũng xài cái này khen dữ lắm. Bữa tụi chị rủ nhau mua chung cho vui đó!",
        type: "I",
        explanation: "Nhóm <b>I</b> đặc biệt thích các hoạt động có tính đội nhóm, dễ bị ảnh hưởng bởi đám đông hoặc người quan tâm xung quanh, mang tính ngẫu hứng và cảm xúc."
    },
    {
        text: "Không sao đâu em, em cứ kiểm tra kỹ từ từ cho anh cũng được. Anh không có gấp. Khi nào team bên anh thống nhất mới chốt được.",
        type: "S",
        explanation: "Nhóm <b>S</b> không thích sự hối thúc. Họ đề cao nhịp điệu ổn định, từ tốn và đặc biệt xem trọng sự đồng thuận của tập thể trước khi ra quyết định."
    },
    {
        text: "Cho tôi hỏi chất liệu vải này có tỷ lệ thành phần cotton là chuẩn bao nhiêu %? Nếu giặt máy nhiệt độ 40 độ C thì độ co rút là bao nhiêu milimet?",
        type: "C",
        explanation: "Những câu hỏi mang tính chất cực kỳ đi sâu vào thông số, tính chất vật lý và đòi hỏi sự chính xác tuyệt đối là đặc thù của <b>nhóm C</b>."
    },
    {
        text: "Chốt nhanh cái giá cuối cùng đi em, anh không nhận deal thêm đâu. Nếu không được anh sang chỗ khác mua luôn bây giờ sếp anh đang hối rồi.",
        type: "D",
        explanation: "Nhóm <b>D</b> có xu hướng nắm quyền kiểm soát, ra quyết định cực nhanh, đôi khi có phần áp đặt và thường xuyên ở trạng thái khẩn trương."
    }
];

let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const scenarioText = document.getElementById('scenario-text');
const questionCounter = document.getElementById('question-counter');
const scoreCounter = document.getElementById('score-counter');
const progressBar = document.getElementById('progress-bar');
const optionBtns = document.querySelectorAll('.option-btn');
const customerAvatar = document.getElementById('customer-avatar');

const feedbackOverlay = document.getElementById('feedback-overlay');
const feedbackIcon = document.getElementById('feedback-icon');
const feedbackTitle = document.getElementById('feedback-title');
const feedbackDesc = document.getElementById('feedback-desc');
const nextBtn = document.getElementById('next-btn');

// Events
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);
nextBtn.addEventListener('click', handleNext);

optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const selectedType = btn.getAttribute('data-type');
        checkAnswer(selectedType);
    });
});

// Seed cho avatar ngẫu nhiên
const avatarSeeds = ["Felix", "Aneka", "Jack", "Mimi", "Sasha", "Max", "Jude", "Leah", "Sam", "Oliver"];

function startGame() {
    // Reset state
    currentQuestionIndex = 0;
    score = 0;
    
    // Shuffle array (Fisher-Yates) for random question order
    for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
    }

    // Switch screens
    startScreen.classList.remove('active');
    startScreen.classList.add('hidden');
    resultScreen.classList.remove('active');
    resultScreen.classList.add('hidden');
    
    // Reset overlay just in case
    feedbackOverlay.classList.add('hidden');
    
    // Add small delay for animation
    setTimeout(() => {
        gameScreen.classList.remove('hidden');
        gameScreen.classList.add('active');
        loadQuestion();
    }, 300);
}

function loadQuestion() {
    const q = questions[currentQuestionIndex];
    
    // Add simple typing animation effect by resetting content
    scenarioText.innerHTML = '';
    
    // Change avatar based on question type / index
    const randomSeed = avatarSeeds[currentQuestionIndex % avatarSeeds.length];
    customerAvatar.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${randomSeed}&backgroundColor=transparent`;
    
    // Optional: add small delay for realism
    setTimeout(() => {
        scenarioText.textContent = q.text;
    }, 150);
    
    // Update counters
    questionCounter.textContent = `Tình huống ${currentQuestionIndex + 1}/${questions.length}`;
    scoreCounter.textContent = `Điểm số: ${score}`;
    
    // Update progress bar
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
}

function checkAnswer(selectedType) {
    const q = questions[currentQuestionIndex];
    const isCorrect = selectedType === q.type;

    // Show overlay
    feedbackOverlay.classList.remove('hidden');

    if (isCorrect) {
        score++;
        feedbackIcon.textContent = "✓";
        feedbackIcon.className = "feedback-icon correct";
        feedbackTitle.textContent = "Chính xác tuyệt đối!";
        feedbackTitle.className = "correct";
        feedbackDesc.innerHTML = `<strong>Khách hàng này thuộc nhóm ${q.type}.</strong><br>${q.explanation}`;
        
        // Update score visually immediately
        scoreCounter.textContent = `Điểm số: ${score}`;
        scoreCounter.style.transform = "scale(1.2)";
        setTimeout(() => scoreCounter.style.transform = "scale(1)", 300);
        
    } else {
        feedbackIcon.textContent = "✕";
        feedbackIcon.className = "feedback-icon incorrect";
        feedbackTitle.textContent = "Chưa chính xác!";
        feedbackTitle.className = "incorrect";
        feedbackDesc.innerHTML = `<strong>Khách hàng này thuộc nhóm ${q.type}.</strong><br><span style="color:#ff6b81;font-size:0.9em">(Bạn đã chọn nhóm ${selectedType})</span><br><br>${q.explanation}`;
    }
}

function handleNext() {
    feedbackOverlay.classList.add('hidden');
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        // Delay loading next to let overlay fade out
        setTimeout(loadQuestion, 200);
    } else {
        setTimeout(showResults, 300);
    }
}

function showResults() {
    // Update final progress bar
    progressBar.style.width = `100%`;
    
    setTimeout(() => {
        gameScreen.classList.remove('active');
        gameScreen.classList.add('hidden');
        
        resultScreen.classList.remove('hidden');
        resultScreen.classList.add('active');

        const finalScoreText = document.getElementById('final-score-text');
        finalScoreText.textContent = `${score}/${questions.length}`;

        const resultTitle = document.getElementById('result-title');
        const resultDesc = document.getElementById('result-desc');
        const finalScoreCircle = document.querySelector('.final-score-circle');

        const percentage = score / questions.length;

        // Custom styling and text based on score
        if (percentage === 1) {
            resultTitle.textContent = "Bậc thầy Tâm lý học CSKH!";
            resultDesc.textContent = "Tuyệt đỉnh! Bạn có khả năng \"đọc vị\" khách hàng cực kỳ nhạy bén. Dịch vụ của bạn chắc chắn mang lại trải nghiệm 5 sao.";
            resultTitle.style.color = "#2ed573";
            finalScoreCircle.style.borderColor = "#2ed573";
            finalScoreCircle.style.boxShadow = "0 0 30px rgba(46, 213, 115, 0.4)";
        } else if (percentage >= 0.7) {
            resultTitle.textContent = "Chuyên viên Giải quyết Vấn đề!";
            resultDesc.textContent = "Rất xuất sắc! Bạn dễ dàng nhận biết dấu hiệu đặc trưng của từng nhóm khách. Rèn luyện chút nữa là thành chuyên gia!";
            resultTitle.style.color = "#a29bfe";
        } else if (percentage >= 0.4) {
            resultTitle.textContent = "Tân binh CSKH Tiềm năng";
            resultDesc.textContent = "Khá tốt. Bạn hãy lưu ý hơn đến nhịp độ nói, và cách đòi hỏi quyền lợi của khách để nhận diện nhóm chính xác hơn nhé.";
            resultTitle.style.color = "#eccc68";
            finalScoreCircle.style.borderColor = "#eccc68";
        } else {
            resultTitle.textContent = "Cần luyện tập thêm";
            resultDesc.textContent = "Khách hàng quả thật là một ẩn số phức tạp. Hãy đọc lại kỹ đặc điểm của 4 nhóm D-I-S-C và thử thách lại nào!";
            resultTitle.style.color = "#ff4757";
            finalScoreCircle.style.borderColor = "#ff4757";
        }
    }, 300);
}
