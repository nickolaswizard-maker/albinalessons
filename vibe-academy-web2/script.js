// Инициализация Telegram WebApp
const tg = window.Telegram.WebApp;

// Сообщаем Телеграму, что приложение готово
tg.ready();
tg.expand(); // Разворачиваем на весь экран

// Основная логика
function checkAnswer(btn, isCorrect) {
    // Блокируем повторные нажатия, если уже угадали
    const container = document.getElementById('quiz-section');
    if (container.classList.contains('solved')) return;

    if (isCorrect) {
        // Правильный ответ!
        btn.classList.add('correct');
        container.classList.add('solved');

        // Показываем фидбек
        const feedback = document.getElementById('feedback');
        feedback.innerText = "🎉 Верно! Без Базы Данных (памяти) я как рыбка — помню 3 секунды.";
        feedback.classList.remove('hidden');

        // Показываем главную кнопку завершения
        setTimeout(() => {
            document.getElementById('main-action').classList.remove('hidden');
            // Вибрация успеха (Haptic Feedback)
            tg.HapticFeedback.notificationOccurred('success');
        }, 500);

    } else {
        // Неправильный ответ
        btn.classList.add('wrong');
        tg.HapticFeedback.notificationOccurred('error');

        // Можно добавить подсказку, но пока просто визуал
    }
}

function finishLesson() {
    // Отправляем данные обратно боту
    // Это ключевой момент: бот получит этот JSON
    const data = JSON.stringify({
        lesson_id: 1,
        status: "completed",
        score: 100,
        achievement: "memory_master"
    });

    tg.sendData(data);

    // Закрываем окно (обычно sendData сама закрывает, но на всякий случай)
    // tg.close();
}
