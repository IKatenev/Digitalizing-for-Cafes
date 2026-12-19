const messages = {
  en: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    sliders: {
      businessTypes: "Business types",
      whyUs: "Why choose Absolut POS",
      gettingStarted: "Getting started",
      payments: "Payment options",
      features: "Included features",
    },
    form: {
      invalid:
        "Please enter your name, a valid email address and a UK phone number, such as 07700 900123 or +44 7700 900123.",
      agreement: "Please tick the privacy acknowledgement.",
      demo: "Your details are valid. This is a demo: your enquiry has not been sent or stored.",
      undelivered: "Your enquiry could not be delivered. Please try again later.",
      unreachable: "Unable to reach the enquiry service. Please try again later.",
    },
  },
  ru: {
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    sliders: {
      businessTypes: "Типы бизнеса",
      whyUs: "Почему выбирают Absolut POS",
      gettingStarted: "Начало работы",
      payments: "Способы оплаты",
      features: "Возможности в каждом тарифе",
    },
    form: {
      invalid:
        "Укажите имя, действующий email и российский номер телефона, например +7 900 000-00-00.",
      agreement: "Отметьте согласие на обработку персональных данных.",
      demo: "Данные заполнены верно. Это демоверсия: заявка никуда не отправлена и не сохранена.",
      undelivered: "Не удалось отправить заявку. Попробуйте позже.",
      unreachable: "Сервис заявок недоступен. Попробуйте позже.",
      responses: {
        200: "Заявка отправлена. Спасибо за обращение!",
        400: "Проверьте имя, email, телефон и согласие на обработку данных.",
        429: "Слишком много заявок. Попробуйте через минуту.",
      },
    },
  },
};

export const locale = document.documentElement.lang === "ru" ? "ru" : "en";
export default messages[locale];
