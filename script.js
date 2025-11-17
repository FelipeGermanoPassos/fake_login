// ========================================
// MÁSCARAS DE INPUT
// ========================================

const Masks = {
  // Máscara de CPF: 000.000.000-00
  cpf(value) {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})/, "$1-$2")
      .replace(/(-\d{2})\d+?$/, "$1");
  },

  // Máscara de Telefone: (00) 00000-0000 ou (00) 0000-0000
  phone(value) {
    value = value.replace(/\D/g, "");
    if (value.length <= 10) {
      return value
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{4})(\d)/, "$1-$2")
        .replace(/(-\d{4})\d+?$/, "$1");
    } else {
      return value
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2")
        .replace(/(-\d{4})\d+?$/, "$1");
    }
  },
};

// ========================================
// VALIDAÇÕES
// ========================================

const Validators = {
  // Valida e-mail
  email(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return { valid: false, message: "E-mail é obrigatório" };
    if (!regex.test(email)) return { valid: false, message: "E-mail inválido" };
    return { valid: true, message: "" };
  },

  // Valida CPF
  cpf(cpf) {
    if (!cpf) return { valid: false, message: "CPF é obrigatório" };

    cpf = cpf.replace(/\D/g, "");

    if (cpf.length !== 11) {
      return { valid: false, message: "CPF deve ter 11 dígitos" };
    }

    // Verifica se todos os dígitos são iguais
    if (/^(\d)\1{10}$/.test(cpf)) {
      return { valid: false, message: "CPF inválido" };
    }

    // Valida os dígitos verificadores
    let sum = 0;
    let remainder;

    for (let i = 1; i <= 9; i++) {
      sum += parseInt(cpf.substring(i - 1, i)) * (11 - i);
    }
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cpf.substring(9, 10))) {
      return { valid: false, message: "CPF inválido" };
    }

    sum = 0;
    for (let i = 1; i <= 10; i++) {
      sum += parseInt(cpf.substring(i - 1, i)) * (12 - i);
    }
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cpf.substring(10, 11))) {
      return { valid: false, message: "CPF inválido" };
    }

    return { valid: true, message: "" };
  },

  // Valida telefone
  phone(phone) {
    if (!phone) return { valid: true, message: "" }; // Telefone é opcional

    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length < 10 || cleaned.length > 11) {
      return { valid: false, message: "Telefone inválido" };
    }
    return { valid: true, message: "" };
  },

  // Valida senha
  password(password) {
    if (!password) return { valid: false, message: "Senha é obrigatória" };
    if (password.length < 6) {
      return { valid: false, message: "Senha deve ter no mínimo 6 caracteres" };
    }
    return { valid: true, message: "" };
  },

  // Calcula força da senha
  passwordStrength(password) {
    if (!password) return { strength: "", score: 0 };

    let score = 0;

    // Comprimento
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;

    // Contém números
    if (/\d/.test(password)) score++;

    // Contém letras minúsculas
    if (/[a-z]/.test(password)) score++;

    // Contém letras maiúsculas
    if (/[A-Z]/.test(password)) score++;

    // Contém caracteres especiais
    if (/[^a-zA-Z0-9]/.test(password)) score++;

    if (score <= 2) return { strength: "weak", score, text: "Senha fraca" };
    if (score <= 4) return { strength: "medium", score, text: "Senha média" };
    return { strength: "strong", score, text: "Senha forte" };
  },
};

// ========================================
// TOAST DE NOTIFICAÇÃO
// ========================================

const Toast = {
  show(message, type = "info") {
    const toast = document.getElementById("toast");
    const toastMessage = toast.querySelector(".toast-message");
    const toastIcon = toast.querySelector(".toast-icon");

    // Remove classes anteriores
    toast.classList.remove("success", "error", "info");

    // Define o tipo
    toast.classList.add(type);

    // Define o ícone baseado no tipo
    const icons = {
      success: "✓",
      error: "✕",
      info: "ℹ",
    };
    toastIcon.textContent = icons[type] || icons.info;

    // Define a mensagem
    toastMessage.textContent = message;

    // Mostra o toast
    toast.classList.add("show");

    // Remove após 3 segundos
    setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  },
};

// ========================================
// GERENCIADOR DE FORMULÁRIO
// ========================================

class FormManager {
  constructor(formId) {
    this.form = document.getElementById(formId);
    this.fields = {};
    this.init();
  }

  init() {
    // Captura todos os inputs do formulário
    const inputs = this.form.querySelectorAll("input[name]");
    inputs.forEach((input) => {
      this.fields[input.name] = {
        element: input,
        errorElement: input
          .closest(".form-group")
          .querySelector(".error-message"),
      };

      // Adiciona listeners
      input.addEventListener("blur", () => this.validateField(input.name));
      input.addEventListener("input", () => this.clearError(input.name));
    });

    // Máscara de CPF
    if (this.fields.cpf) {
      this.fields.cpf.element.addEventListener("input", (e) => {
        e.target.value = Masks.cpf(e.target.value);
      });
    }

    // Máscara de telefone
    if (this.fields.phone) {
      this.fields.phone.element.addEventListener("input", (e) => {
        e.target.value = Masks.phone(e.target.value);
      });
    }

    // Força da senha
    if (this.fields.password) {
      const strengthContainer = this.form.querySelector(".password-strength");
      const strengthFill = strengthContainer.querySelector(".strength-fill");
      const strengthText = strengthContainer.querySelector(".strength-text");

      this.fields.password.element.addEventListener("input", (e) => {
        const value = e.target.value;
        if (value) {
          const result = Validators.passwordStrength(value);
          strengthContainer.classList.add("visible");
          strengthFill.className = "strength-fill " + result.strength;
          strengthText.textContent = result.text;
        } else {
          strengthContainer.classList.remove("visible");
        }
      });
    }

    // Toggle de senha
    const togglePassword = this.form.querySelector(".toggle-password");
    if (togglePassword) {
      togglePassword.addEventListener("click", () => {
        const passwordInput = this.fields.password.element;
        const eyeOpen = togglePassword.querySelector(".eye-open");
        const eyeClosed = togglePassword.querySelector(".eye-closed");

        if (passwordInput.type === "password") {
          passwordInput.type = "text";
          eyeOpen.style.display = "none";
          eyeClosed.style.display = "block";
        } else {
          passwordInput.type = "password";
          eyeOpen.style.display = "block";
          eyeClosed.style.display = "none";
        }
      });
    }

    // Submit do formulário
    this.form.addEventListener("submit", (e) => this.handleSubmit(e));
  }

  validateField(fieldName) {
    const field = this.fields[fieldName];
    if (!field) return true;

    const value = field.element.value;
    let validation = { valid: true, message: "" };

    // Aplica validação apropriada
    switch (fieldName) {
      case "email":
        validation = Validators.email(value);
        break;
      case "cpf":
        validation = Validators.cpf(value);
        break;
      case "phone":
        validation = Validators.phone(value);
        break;
      case "password":
        validation = Validators.password(value);
        break;
    }

    if (!validation.valid) {
      this.showError(fieldName, validation.message);
      return false;
    } else {
      this.clearError(fieldName);
      return true;
    }
  }

  showError(fieldName, message) {
    const field = this.fields[fieldName];
    if (!field) return;

    field.element.classList.add("error");
    field.element.classList.remove("success");
    field.errorElement.textContent = message;
  }

  clearError(fieldName) {
    const field = this.fields[fieldName];
    if (!field) return;

    field.element.classList.remove("error");
    field.errorElement.textContent = "";
  }

  validateAll() {
    let isValid = true;
    const requiredFields = ["email", "cpf", "password"];

    requiredFields.forEach((fieldName) => {
      if (!this.validateField(fieldName)) {
        isValid = false;
      }
    });

    // Valida telefone se preenchido
    if (this.fields.phone && this.fields.phone.element.value) {
      if (!this.validateField("phone")) {
        isValid = false;
      }
    }

    return isValid;
  }

  async handleSubmit(e) {
    e.preventDefault();

    // Valida todos os campos
    if (!this.validateAll()) {
      Toast.show("Por favor, corrija os erros no formulário", "error");
      return;
    }

    // Desabilita o botão e mostra loader
    const submitBtn = document.getElementById("submitBtn");
    const btnText = submitBtn.querySelector(".btn-text");
    const btnLoader = submitBtn.querySelector(".btn-loader");

    submitBtn.disabled = true;
    btnText.style.display = "none";
    btnLoader.style.display = "block";

    // Simula requisição de login (fake)
    try {
      await this.fakeLogin();

      // Sucesso
      Toast.show("Login realizado com sucesso!", "success");

      // Marca todos os campos como sucesso
      Object.keys(this.fields).forEach((fieldName) => {
        this.fields[fieldName].element.classList.add("success");
      });

      // Limpa o formulário após 2 segundos
      setTimeout(() => {
        this.form.reset();
        Object.keys(this.fields).forEach((fieldName) => {
          this.fields[fieldName].element.classList.remove("success");
        });
        const strengthContainer = this.form.querySelector(".password-strength");
        if (strengthContainer) {
          strengthContainer.classList.remove("visible");
        }
      }, 2000);
    } catch (error) {
      Toast.show("Erro ao realizar login. Tente novamente.", "error");
    } finally {
      // Reabilita o botão
      setTimeout(() => {
        submitBtn.disabled = false;
        btnText.style.display = "block";
        btnLoader.style.display = "none";
      }, 1500);
    }
  }

  fakeLogin() {
    // Simula uma chamada assíncrona de login
    return new Promise((resolve) => {
      setTimeout(() => {
        // Aqui você poderia fazer uma validação fake dos dados
        // Por exemplo, verificar se o email é válido, etc.
        resolve({ success: true });
      }, 1500);
    });
  }

  getFormData() {
    const data = {};
    Object.keys(this.fields).forEach((fieldName) => {
      data[fieldName] = this.fields[fieldName].element.value;
    });
    return data;
  }
}

// ========================================
// INICIALIZAÇÃO
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  // Inicializa o gerenciador de formulário
  const formManager = new FormManager("loginForm");

  // Previne comportamento padrão do link "Esqueceu a senha?"
  const forgotPasswordLink = document.querySelector(".forgot-password");
  if (forgotPasswordLink) {
    forgotPasswordLink.addEventListener("click", (e) => {
      e.preventDefault();
      Toast.show(
        "Funcionalidade de recuperação de senha em desenvolvimento",
        "info"
      );
    });
  }

  // Previne comportamento padrão do link "Cadastre-se"
  const signupLink = document.querySelector(".signup-link a");
  if (signupLink) {
    signupLink.addEventListener("click", (e) => {
      e.preventDefault();
      Toast.show("Funcionalidade de cadastro em desenvolvimento", "info");
    });
  }

  // Log de inicialização
  console.log("🚀 Sistema de Login Fake inicializado com sucesso!");
  console.log("📋 Funcionalidades ativas:");
  console.log("  ✓ Validação de e-mail");
  console.log("  ✓ Validação de CPF com dígitos verificadores");
  console.log("  ✓ Validação de telefone");
  console.log("  ✓ Validação de senha com indicador de força");
  console.log("  ✓ Máscaras automáticas para CPF e telefone");
  console.log("  ✓ Toggle de visibilidade de senha");
  console.log("  ✓ Feedback visual em tempo real");
  console.log("  ✓ Notificações toast");
  console.log("  ✓ Design responsivo");
});

// ========================================
// EXPORTA PARA USO GLOBAL (OPCIONAL)
// ========================================

window.Masks = Masks;
window.Validators = Validators;
window.Toast = Toast;
