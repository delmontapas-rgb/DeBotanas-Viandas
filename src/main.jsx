import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Ban,
  CalendarDays,
  CheckCircle2,
  HelpCircle,
  Info,
  Leaf,
  Truck,
  Utensils,
  Wheat,
  X
} from "lucide-react";
import "./styles.css";
import brandLogo from "../Logo/Logo de Botanas Market Negro.png";
import AdminDashboard from "./components/AdminDashboard.jsx";
import BottomCurvedBar from "./components/BottomCurvedBar.jsx";
import pechugaAlGrillImage from "./assets/menu-fijo/pechuga-al-grill.jpg";
import milanesaDePolloImage from "./assets/menu-fijo/milanesa-de-pollo.jpg";
import tortillaDePapaImage from "./assets/menu-fijo/tortilla-de-papa.jpg";
import ensaladaCesarImage from "./assets/menu-fijo/ensalada-cesar.jpg";
import ensaladaTibiaPolloImage from "./assets/menu-fijo/ensalada-tibia-pollo.jpg";
import ensaladaMixVerduraImage from "./assets/menu-fijo/ensalada-mix-verdura.jpg";

const features = [
  { icon: Leaf, label: "Ingredientes de calidad" },
  { icon: CalendarDays, label: "Planificación semanal" },
  { icon: Truck, label: "Delivery a la oficina" }
];

const employees = {
  VICKY: {
    name: "Victor",
    company: "VADIEG"
  },
  K7M2Q9: {
    name: "Alexis Caruso",
    company: "VADIEG"
  },
  R4T8L1: {
    name: "Bentacourt Yeninfer",
    company: "VADIEG"
  },
  P9X3A6: {
    name: "Cabañez Agustina",
    company: "VADIEG"
  },
  N5B2V8: {
    name: "Correa Lucas",
    company: "VADIEG"
  },
  Z1K7D4: {
    name: "Damian Villafañe",
    company: "VADIEG"
  },
  H8C5M2: {
    name: "Federico Jover",
    company: "VADIEG"
  },
  L3W9F6: {
    name: "Garay Erica",
    company: "VADIEG"
  },
  T6Q1R5: {
    name: "Gonzalez Nicolas",
    company: "VADIEG"
  },
  B2Y8K7: {
    name: "Javier Alberti",
    company: "VADIEG"
  },
  M9D4S1: {
    name: "Juan Martin Rencoret",
    company: "VADIEG"
  },
  C7V3N8: {
    name: "Lopez Imanol",
    company: "VADIEG"
  },
  F1P6X9: {
    name: "Martinez Luciana",
    company: "VADIEG"
  },
  Y5L2H7: {
    name: "Medina Solangel",
    company: "VADIEG"
  },
  D8R4Q3: {
    name: "Padrón Alexis",
    company: "VADIEG"
  },
  A6N9T2: {
    name: "Paredes Micaela",
    company: "VADIEG"
  },
  W3K5B1: {
    name: "Pierantozzi Paula",
    company: "VADIEG"
  },
  Q7F2M8: {
    name: "Surghy Karina",
    company: "VADIEG"
  },
  V4C9L6: {
    name: "Zampedri Mariela",
    company: "VADIEG"
  },
  X1T8P5: {
    name: "Gomez Celina",
    company: "VADIEG"
  },
  S6H3Y9: {
    name: "Lopez Sofia",
    company: "VADIEG"
  },
  J9V2D7: {
    name: "Alejandro Bonetto",
    company: "VADIEG"
  },
  G5R8A1: {
    name: "Jose Maria Azar",
    company: "VADIEG"
  }
};

const weekDays = [
  { id: "lunes", day: "LUN", label: "Lunes", date: "1/6" },
  { id: "martes", day: "MAR", label: "Martes", date: "2/6" },
  { id: "miercoles", day: "MIE", label: "Miércoles", date: "3/6" },
  { id: "jueves", day: "JUE", label: "Jueves", date: "4/6" },
  { id: "viernes", day: "VIE", label: "Viernes", date: "5/6" }
];

const meals = [
  {
    id: "pollo-pure",
    section: "main",
    title: "Pollo grillé con puré",
    description: "Con brócoli salteado y semillas",
    tag: "Proteico",
    vegetarian: false,
    sinTacc: true,
    calories: 620,
    ingredients: "Pollo grillado, puré de papa, brócoli, aceite de oliva y semillas."
  },
  {
    id: "guiso-lentejas",
    section: "main",
    title: "Guiso de lentejas",
    description: "Con batata rostizada y yogur",
    tag: "Vegetariano",
    vegetarian: true,
    sinTacc: true,
    calories: 540,
    ingredients: "Lentejas, batata, zanahoria, tomate, especias suaves y yogur natural."
  },
  {
    id: "pechuga-al-grill",
    section: "fixed",
    title: "Pechuga al Grill",
    description: "Pechuga grillada con guarnicion a eleccion.",
    tag: "Proteico",
    vegetarian: false,
    sinTacc: true,
    calories: 520,
    ingredients: "Pechuga de pollo grillada, hierbas suaves y guarnicion a eleccion.",
    garnishOptions: ["Fritas", "Ensalada"],
    locked: true,
    image: pechugaAlGrillImage
  },
  {
    id: "milanesa-de-pollo",
    section: "fixed",
    title: "Milanesa de Pollo",
    description: "Milanesa de pollo con guarnicion a eleccion.",
    tag: "Proteico",
    vegetarian: false,
    sinTacc: false,
    calories: 690,
    ingredients: "Milanesa de pollo, rebozado dorado y guarnicion a eleccion.",
    garnishOptions: ["Fritas", "Ensalada"],
    locked: true,
    image: milanesaDePolloImage
  },
  {
    id: "tortilla-de-papa",
    section: "fixed",
    title: "Tortilla de papa",
    description: "Tortilla casera de papa con ensalada fresca.",
    tag: "Vegetariano",
    vegetarian: true,
    sinTacc: true,
    calories: 480,
    ingredients: "Papa, huevo, cebolla, aceite y ensalada de vegetales frescos.",
    garnishOptions: ["Ensalada"],
    locked: true,
    image: tortillaDePapaImage
  },
  {
    id: "ensalada-cesar",
    section: "fixed",
    title: "Ensalada Cesar",
    description: "Mix verde con pollo, croutons y aderezo cesar.",
    tag: "Proteico",
    vegetarian: false,
    sinTacc: false,
    calories: 520,
    ingredients: "Lechuga, pollo, croutons, queso y aderezo cesar.",
    garnishOptions: [],
    locked: true,
    image: ensaladaCesarImage
  },
  {
    id: "ensalada-tibia-pollo",
    section: "fixed",
    title: "Ensalada Tibia con bastones de pollo",
    description: "Ensalada tibia con bastones crocantes de pollo.",
    tag: "Proteico",
    vegetarian: false,
    sinTacc: false,
    calories: 560,
    ingredients: "Hojas verdes, vegetales frescos, bastones de pollo y aderezo suave.",
    garnishOptions: [],
    locked: true,
    image: ensaladaTibiaPolloImage
  },
  {
    id: "ensalada-mix-verdura",
    section: "fixed",
    title: "Ensalada mix de verdura",
    description: "Mix fresco de verduras con huevo y aderezo.",
    tag: "Vegetariano",
    vegetarian: true,
    sinTacc: true,
    calories: 360,
    ingredients: "Lechuga, tomate, zanahoria, huevo, queso y vegetales de estacion.",
    garnishOptions: [],
    locked: true,
    image: ensaladaMixVerduraImage
  }
];

const heroImages = Object.values(
  import.meta.glob("../Imagen Pricipal/*.{jpg,JPG,jpeg,JPEG,png,PNG,webp,WEBP}", {
    eager: true,
    import: "default",
    query: "?url"
  })
);

const EMPLOYEE_CODE_STORAGE_KEY = "deBotanasEmployeeCode";
const ADMIN_SETTINGS_STORAGE_KEY = "deBotanasAdminSettings";
const ORDERS_STORAGE_KEY = "deBotanasOrders";
const ADMIN_SESSION_STORAGE_KEY = "deBotanasAdminAuthorized";
const ADMIN_ACCESS_CODE = "vicky369";
const garnishOptions = ["Fritas", "Ensalada"];
const specialOrderWhatsapp = "5493512372510";
const specialOrderMessage =
  "Hola De Botanas, quiero consultar por un pedido aparte porque hoy no hay menu establecido.";
const supportMessage =
  "Hola De Botanas, tengo problemas con mi código de empleado para ingresar al pedido.";

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseLocalDate(dateValue) {
  if (!dateValue) return null;
  const [year, month, day] = dateValue.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addDays(date, amount) {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + amount);
  return nextDate;
}

function getNextMondayInputValue() {
  const today = new Date();
  const dayOfWeek = today.getDay();
  const daysUntilMonday = (8 - dayOfWeek) % 7 || 7;
  return toDateInputValue(addDays(today, daysUntilMonday));
}

function buildWeekDaysFromMonday(mondayValue) {
  const monday = parseLocalDate(mondayValue);
  const dayNames = [
    { id: "lunes", day: "LUN", label: "Lunes" },
    { id: "martes", day: "MAR", label: "Martes" },
    { id: "miercoles", day: "MIE", label: "Miércoles" },
    { id: "jueves", day: "JUE", label: "Jueves" },
    { id: "viernes", day: "VIE", label: "Viernes" }
  ];

  if (!monday) return weekDays;

  return dayNames.map((item, index) => {
    const date = addDays(monday, index);
    return {
      ...item,
      date: `${date.getDate()}/${date.getMonth() + 1}`
    };
  });
}

function mergeWeekDaySettings(generatedWeekDays, savedWeekDays = []) {
  return generatedWeekDays.map((day) => {
    const savedDay = savedWeekDays.find((item) => item.id === day.id);
    return {
      ...day,
      noMenu: Boolean(savedDay?.noMenu)
    };
  });
}

function getOrderWindow(targetWeekMonday) {
  const monday = parseLocalDate(targetWeekMonday);

  if (!monday) {
    return null;
  }

  const opensAt = addDays(monday, -4);
  opensAt.setHours(0, 0, 0, 0);

  const closesAt = new Date(monday);
  closesAt.setHours(9, 0, 0, 0);

  return { opensAt, closesAt };
}

function formatOrderDateTime(date) {
  return date.toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function getOrderingStatus(settings) {
  const orderWindow = getOrderWindow(settings.targetWeekMonday);
  const now = new Date();

  if (!settings.menuActive) {
    return {
      canOrder: false,
      message: "El menú está pausado por administración."
    };
  }

  if (!orderWindow) {
    return {
      canOrder: false,
      message: "Todavía no hay una semana de menú configurada."
    };
  }

  if (now < orderWindow.opensAt) {
    return {
      canOrder: false,
      message: `El menú abre el ${formatOrderDateTime(orderWindow.opensAt)}.`
    };
  }

  if (now > orderWindow.closesAt) {
    return {
      canOrder: false,
      message: "Se terminó la fecha para elegir el menú. Estamos armando la propuesta de la semana que viene."
    };
  }

  return {
    canOrder: true,
    message: `Podés elegir hasta el ${formatOrderDateTime(orderWindow.closesAt)}.`
  };
}

const defaultTargetWeekMonday = getNextMondayInputValue();

const defaultAdminSettings = {
  companyName: "VADIEG",
  menuActive: true,
  targetWeekMonday: defaultTargetWeekMonday,
  weekDays: buildWeekDaysFromMonday(defaultTargetWeekMonday),
  meals,
  employees
};

function loadAdminSettings() {
  try {
    const savedSettings = window.localStorage.getItem(ADMIN_SETTINGS_STORAGE_KEY);

    if (!savedSettings) {
      return defaultAdminSettings;
    }

    const parsedSettings = {
      ...defaultAdminSettings,
      ...JSON.parse(savedSettings)
    };
    const savedMeals = parsedSettings.meals || defaultAdminSettings.meals;
    const savedMealsById = Object.fromEntries(savedMeals.map((meal) => [meal.id, meal]));
    const fixedMeals = defaultAdminSettings.meals
      .filter((meal) => meal.section === "fixed" && meal.locked)
      .map((meal) => ({
        ...meal,
        ...(savedMealsById[meal.id] || {}),
        locked: true,
        section: "fixed"
      }));
    const editableMeals = savedMeals.filter(
      (meal) => meal.section !== "fixed"
    );

    return {
      ...parsedSettings,
      employees: {
        ...defaultAdminSettings.employees,
        ...(parsedSettings.employees || {})
      },
      meals: [...editableMeals, ...fixedMeals],
      weekDays: parsedSettings.targetWeekMonday
        ? mergeWeekDaySettings(buildWeekDaysFromMonday(parsedSettings.targetWeekMonday), parsedSettings.weekDays)
        : parsedSettings.weekDays
    };
  } catch {
    return defaultAdminSettings;
  }
}

function loadStoredOrders() {
  try {
    return JSON.parse(window.localStorage.getItem(ORDERS_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function createInitialSelections(activeWeekDays = weekDays) {
  return Object.fromEntries(
    activeWeekDays.map((day) => [
      day.id,
      { status: day.noMenu ? "no-menu" : "pending", mealId: "", garnish: "" }
    ])
  );
}

function getMealGarnishes(meal) {
  return Array.isArray(meal.garnishOptions) ? meal.garnishOptions : garnishOptions;
}

function getDayStatus(selection) {
  if (selection.status === "selected") return "selected";
  if (selection.status === "skip") return "skip";
  if (selection.status === "no-menu") return "no-menu";
  return "pending";
}

function HomeScreen({
  adminCode,
  adminCodeError,
  activeHeroImage,
  employeeCode,
  employeeCodeError,
  isAdminModalOpen,
  isCodeModalOpen,
  rememberEmployeeCode,
  setAdminCode,
  setAdminCodeError,
  setIsAdminModalOpen,
  setEmployeeCode,
  setEmployeeCodeError,
  setIsCodeModalOpen,
  setRememberEmployeeCode,
  settings,
  onSubmitAdminCode,
  onSubmitCode
}) {
  return (
    <>
      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <img className="hero-logo" src={brandLogo} alt="De Botanas" />
        <div className="hero-slideshow" aria-label="Fotos de viandas De Botanas">
          {heroImages[activeHeroImage] && (
            <img
              className="hero-slide"
              src={heroImages[activeHeroImage]}
              alt=""
              aria-hidden="true"
              key={heroImages[activeHeroImage]}
            />
          )}
        </div>
        <div className="wave" aria-hidden="true">
          <svg viewBox="0 0 430 62" preserveAspectRatio="none">
            <path d="M0 35C72 56 124 34 184 18C258-1 315 7 430 35V62H0V35Z" />
          </svg>
        </div>
      </section>

      <section className="intro" aria-labelledby="hero-title">
        <Utensils className="food-mark" size={24} strokeWidth={1.25} aria-hidden="true" />
        <h1 id="hero-title">
          <span>Viandas</span>
          <em>para empresas</em>
        </h1>
        <div className="divider" aria-hidden="true">
          <span />
        </div>
        <p>Cada jueves activamos el menú para la semana siguiente</p>
        <button
          className="primary-cta"
          type="button"
          onClick={() => setIsCodeModalOpen(true)}
        >
          <span>{settings.companyName}</span>
          <ArrowRight size={24} strokeWidth={1.35} aria-hidden="true" />
        </button>
      </section>

      <section className="benefits-section" aria-label="Beneficios">
        <div className="benefits-grid">
          {features.map(({ icon: Icon, label }) => (
            <article className="feature" key={label}>
              <span className="feature-icon">
                <Icon size={27} strokeWidth={1.35} />
              </span>
              <p>{label}</p>
            </article>
          ))}
        </div>
        <BottomCurvedBar />
      </section>

      <button
        className="hidden-admin-entry"
        type="button"
        aria-label="Ingreso administrador"
        onClick={() => setIsAdminModalOpen(true)}
      >
        Admin
      </button>

      {isCodeModalOpen && (
        <div
          className="employee-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="employee-modal-title"
          onClick={() => setIsCodeModalOpen(false)}
        >
          <form
            className="employee-modal__panel"
            onClick={(event) => event.stopPropagation()}
            onSubmit={onSubmitCode}
          >
            <button
              className="employee-modal__close"
              type="button"
              aria-label="Cerrar"
              onClick={() => setIsCodeModalOpen(false)}
            >
              <X size={18} strokeWidth={1.8} />
            </button>
            <span className="employee-modal__kicker">Acceso empresas</span>
            <h2 id="employee-modal-title">Código de empleado</h2>
            <p>Ingresá tu código único para continuar con el pedido.</p>
            <label className="employee-modal__field">
              Código
              <input
                autoFocus
                inputMode="text"
                autoComplete="one-time-code"
                placeholder="Ej: VICKY"
                value={employeeCode}
                aria-invalid={employeeCodeError ? "true" : "false"}
                onChange={(event) => {
                  setEmployeeCode(event.target.value.toUpperCase());
                  setEmployeeCodeError("");
                }}
              />
            </label>
            {employeeCodeError && <p className="employee-modal__error">{employeeCodeError}</p>}
            <label className="employee-modal__remember">
              <input
                type="checkbox"
                checked={rememberEmployeeCode}
                onChange={(event) => setRememberEmployeeCode(event.target.checked)}
              />
              Recordar código en este dispositivo
            </label>
            <button className="employee-modal__submit" type="submit">
              Continuar
            </button>
            <a
              className="employee-modal__support"
              href={`https://wa.me/?text=${encodeURIComponent(supportMessage)}`}
              target="_blank"
              rel="noreferrer"
            >
              Tengo problemas con mi código, contactar a soporte
            </a>
          </form>
        </div>
      )}

      {isAdminModalOpen && (
        <div
          className="employee-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-modal-title"
          onClick={() => setIsAdminModalOpen(false)}
        >
          <form
            className="employee-modal__panel"
            onClick={(event) => event.stopPropagation()}
            onSubmit={onSubmitAdminCode}
          >
            <button
              className="employee-modal__close"
              type="button"
              aria-label="Cerrar"
              onClick={() => setIsAdminModalOpen(false)}
            >
              <X size={18} strokeWidth={1.8} />
            </button>
            <span className="employee-modal__kicker">Panel privado</span>
            <h2 id="admin-modal-title">Administrador</h2>
            <p>Ingresá el código interno para abrir el panel de gestión.</p>
            <label className="employee-modal__field">
              Código admin
              <input
                autoFocus
                type="password"
                placeholder="Código"
                value={adminCode}
                aria-invalid={adminCodeError ? "true" : "false"}
                onChange={(event) => {
                  setAdminCode(event.target.value);
                  setAdminCodeError("");
                }}
              />
            </label>
            {adminCodeError && <p className="employee-modal__error">{adminCodeError}</p>}
            <button className="employee-modal__submit" type="submit">
              Entrar al admin
            </button>
          </form>
        </div>
      )}
    </>
  );
}

function MenuScreen({ employee, onSaveOrder, orderingStatus, settings }) {
  const activeWeekDays = settings.weekDays;
  const activeMeals = settings.meals;
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [daySelections, setDaySelections] = useState(() => createInitialSelections(activeWeekDays));
  const [draftMealId, setDraftMealId] = useState("");
  const [draftGarnish, setDraftGarnish] = useState("");
  const [draftSkip, setDraftSkip] = useState(false);
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [sinTaccOnly, setSinTaccOnly] = useState(false);
  const [detailMeal, setDetailMeal] = useState(null);
  const [showSummary, setShowSummary] = useState(false);
  const [lunchesConfirmed, setLunchesConfirmed] = useState(false);
  const [returnToSummaryAfterEdit, setReturnToSummaryAfterEdit] = useState(false);

  const activeDay = activeWeekDays[activeDayIndex];
  const activeSelection = daySelections[activeDay.id];
  const isNoMenuDay = Boolean(activeDay.noMenu);

  const mealImages = useMemo(() => {
    return activeMeals.reduce((imagesByMeal, meal, index) => {
      imagesByMeal[meal.id] = heroImages[index % heroImages.length];
      return imagesByMeal;
    }, {});
  }, [activeMeals]);

  const mealsById = useMemo(() => {
    return activeMeals.reduce((mealsMap, meal) => {
      mealsMap[meal.id] = meal;
      return mealsMap;
    }, {});
  }, [activeMeals]);

  const filteredMeals = useMemo(() => {
    return activeMeals.filter((meal) => {
      if (vegetarianOnly && !meal.vegetarian) return false;
      if (sinTaccOnly && !meal.sinTacc) return false;
      return true;
    });
  }, [activeMeals, vegetarianOnly, sinTaccOnly]);

  const mainMeals = filteredMeals.filter((meal) => {
    if (meal.section !== "main") return false;
    if (!meal.days || meal.days.length === 0) return true;
    return meal.days.includes(activeDay.id);
  });
  const fixedMeals = filteredMeals.filter((meal) => meal.section === "fixed");
  const selectedMeal = mealsById[draftMealId];
  const selectedMealGarnishes = selectedMeal ? getMealGarnishes(selectedMeal) : [];
  const requiresGarnish = !draftSkip && Boolean(draftMealId) && selectedMealGarnishes.length > 0;
  const canConfirm = !isNoMenuDay && (draftSkip || (Boolean(draftMealId) && (!requiresGarnish || Boolean(draftGarnish))));

  useEffect(() => {
    setDraftMealId(activeSelection.mealId || "");
    setDraftGarnish(activeSelection.garnish || "");
    setDraftSkip(activeSelection.status === "skip");
  }, [activeDay.id, activeSelection.garnish, activeSelection.mealId, activeSelection.status]);

  const handleConfirmSelection = () => {
    if (!canConfirm) return;

    const nextSelections = {
      ...daySelections,
      [activeDay.id]: {
        status: draftSkip ? "skip" : "selected",
        mealId: draftSkip ? "" : draftMealId,
        garnish: draftSkip ? "" : draftGarnish
      }
    };

    setDaySelections(nextSelections);
    setLunchesConfirmed(false);

    const nextPendingIndex = activeWeekDays.findIndex((day) => nextSelections[day.id].status === "pending");

    if (returnToSummaryAfterEdit || nextPendingIndex === -1) {
      setReturnToSummaryAfterEdit(false);
      setShowSummary(true);
      return;
    }

    setActiveDayIndex(nextPendingIndex);
  };

  const handleSelectMeal = (mealId) => {
    const nextMeal = mealsById[mealId];
    const nextGarnishes = nextMeal ? getMealGarnishes(nextMeal) : [];

    setDraftMealId(mealId);
    setDraftGarnish(nextGarnishes.length === 1 ? nextGarnishes[0] : "");
    setDraftSkip(false);
  };

  const handleSkipDay = () => {
    setDraftMealId("");
    setDraftGarnish("");
    setDraftSkip(true);
  };

  const handleEditDay = (dayIndex) => {
    setActiveDayIndex(dayIndex);
    setReturnToSummaryAfterEdit(true);
    setLunchesConfirmed(false);
    setShowSummary(false);
  };

  const handleConfirmWeeklyOrder = (notes) => {
    const order = {
      id: `pedido-${Date.now()}`,
      createdAt: new Date().toISOString(),
      employee,
      notes: notes.trim(),
      weekDays: activeWeekDays,
      selections: activeWeekDays.map((day) => {
        const selection = daySelections[day.id];
        const meal = mealsById[selection.mealId];

        return {
          dayId: day.id,
          day: day.label,
          date: day.date,
          status: selection.status,
          mealId: selection.mealId,
          mealTitle: meal?.title || "",
          garnish: selection.garnish || ""
        };
      })
    };

    onSaveOrder(order);
    setLunchesConfirmed(true);
  };

  if (showSummary) {
    return (
      <WeeklySummary
        confirmed={lunchesConfirmed}
        daySelections={daySelections}
        employee={employee}
        mealsById={mealsById}
        orderingStatus={orderingStatus}
        weekDays={activeWeekDays}
        onConfirm={handleConfirmWeeklyOrder}
        onEditDay={handleEditDay}
      />
    );
  }

  return (
    <section className="menu-page" aria-label="Menú semanal">
      <header className="menu-header">
        <div className="menu-avatar">
          <Leaf size={28} strokeWidth={1.35} />
        </div>
        <div>
          <span>{employee.company} · Pedido semanal</span>
          <p>Hola, {employee.name}</p>
          <small>Elegí una comida por día. Te vamos guiando hasta completar la semana.</small>
        </div>
      </header>

      <div className="week-strip" aria-label="Días de entrega">
        {activeWeekDays.map((item, index) => {
          const status = getDayStatus(daySelections[item.id]);
          const StatusIcon = status === "selected" ? CheckCircle2 : status === "skip" ? Ban : status === "no-menu" ? Info : HelpCircle;

          return (
            <button
              className={`day-pill is-${status} ${index === activeDayIndex ? "is-active" : ""}`}
              type="button"
              onClick={() => setActiveDayIndex(index)}
              key={item.id}
            >
              <strong>{item.day}</strong>
              <span>{item.date}</span>
              <small>{item.label}</small>
              <em>
                <StatusIcon size={12} strokeWidth={1.8} />
                {status === "selected" ? "Elegido" : status === "skip" ? "No come" : status === "no-menu" ? "Sin menu" : "Pendiente"}
              </em>
            </button>
          );
        })}
      </div>

      {isNoMenuDay ? (
        <section className="no-menu-notice" role="status">
          <Info size={22} strokeWidth={1.6} />
          <div>
            <strong>Hoy no hay un menu establecido</strong>
            <p>Si queres pedir algo aparte, podemos coordinarlo por WhatsApp.</p>
            <a
              href={`https://wa.me/${specialOrderWhatsapp}?text=${encodeURIComponent(specialOrderMessage)}`}
              target="_blank"
              rel="noreferrer"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </section>
      ) : (
        <>
          <div className="menu-filters">
            <button
              className={vegetarianOnly ? "is-on" : ""}
              type="button"
              onClick={() => setVegetarianOnly((current) => !current)}
            >
              <Leaf size={17} strokeWidth={1.4} />
              Vegetariano
              <span />
            </button>
            <button
              className={sinTaccOnly ? "is-on" : ""}
              type="button"
              onClick={() => setSinTaccOnly((current) => !current)}
            >
              <Wheat size={17} strokeWidth={1.4} />
              Sin TACC
              <span />
            </button>
          </div>

          <button
            className={`skip-day ${draftSkip ? "is-selected" : ""}`}
            type="button"
            onClick={handleSkipDay}
          >
            <Ban size={16} strokeWidth={1.7} />
            <span>
              No voy a comer
              <small>Marcar este dia sin vianda</small>
            </span>
          </button>

          <section className="meal-section">
            <div className="meal-title">
              <Leaf size={18} strokeWidth={1.35} />
              <div>
                <h2>Menu del {activeDay.label}</h2>
                <p>Selecciona una opcion para confirmar este dia</p>
              </div>
            </div>

            <div className="main-meals">
              {mainMeals.map((meal) => (
                <MealCard
                  image={mealImages[meal.id]}
                  isSelected={draftMealId === meal.id && !draftSkip}
                  meal={meal}
                  onOpenDetail={() => setDetailMeal(meal)}
                  onSelect={() => handleSelectMeal(meal.id)}
                  variant="large"
                  key={meal.id}
                />
              ))}
            </div>

            <p className="fixed-menu-label">Menu fijo</p>
            <div className="fixed-meals">
              {fixedMeals.map((meal) => (
                <MealCard
                  image={mealImages[meal.id]}
                  isSelected={draftMealId === meal.id && !draftSkip}
                  meal={meal}
                  onOpenDetail={() => setDetailMeal(meal)}
                  onSelect={() => handleSelectMeal(meal.id)}
                  variant="small"
                  key={meal.id}
                />
              ))}
            </div>

            {selectedMeal && selectedMealGarnishes.length > 0 && !draftSkip && (
              <div className="garnish-picker" aria-label="Elegir guarnicion">
                <div>
                  <strong>Elegi la guarnicion</strong>
                  <span>{selectedMeal.title}</span>
                </div>
                <div className="garnish-options">
                  {selectedMealGarnishes.map((garnish) => (
                    <button
                      className={draftGarnish === garnish ? "is-selected" : ""}
                      type="button"
                      onClick={() => setDraftGarnish(garnish)}
                      key={garnish}
                    >
                      {garnish}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredMeals.length === 0 && (
              <p className="empty-menu">No hay opciones disponibles con esos filtros.</p>
            )}
          </section>

          <button
            className="confirm-selection"
            type="button"
            disabled={!canConfirm}
            onClick={handleConfirmSelection}
          >
            Confirmar {activeDay.label}
          </button>
        </>
      )}
      {detailMeal && (
        <MealDetailModal
          image={mealImages[detailMeal.id]}
          meal={detailMeal}
          onClose={() => setDetailMeal(null)}
          onSelect={() => {
            handleSelectMeal(detailMeal.id);
            setDetailMeal(null);
          }}
        />
      )}
    </section>
  );
}

function WeeklySummary({ confirmed, daySelections, employee, mealsById, orderingStatus, weekDays, onConfirm, onEditDay }) {
  const [confirmError, setConfirmError] = useState("");
  const [orderNotes, setOrderNotes] = useState("");

  const handleFinalConfirm = () => {
    if (!orderingStatus.canOrder) {
      setConfirmError(
        "No se pueden modificar ni confirmar pedidos porque el plazo ya finalizó. Cualquier inconveniente, comunicate por WhatsApp."
      );
      return;
    }

    setConfirmError("");
    onConfirm(orderNotes);
  };

  return (
    <section className="summary-page" aria-label="Resumen de almuerzos">
      <header className="summary-header">
        <span>Revisi&oacute;n final</span>
        <h1>Resumen de almuerzos</h1>
        <p>
          {employee.name}, revis&aacute; tu selecci&oacute;n semanal antes de confirmar el pedido de viandas.
        </p>
      </header>

      <div className="summary-card">
        <p className="summary-profile-title">Profile</p>
        <div className="summary-user">
          <span>{employee.company}</span>
          <strong>{employee.name}</strong>
        </div>

        <div className="summary-list">
          {weekDays.map((day, dayIndex) => {
            const selection = daySelections[day.id];
            const selectedMeal = mealsById[selection.mealId];
            const isSkip = selection.status === "skip";
            const isSelected = selection.status === "selected";
            const isNoMenu = selection.status === "no-menu";
            const StatusIcon = isSelected ? CheckCircle2 : isSkip ? Ban : isNoMenu ? Info : HelpCircle;

            return (
              <article
                className={`summary-item ${isSelected ? "is-selected" : ""} ${
                  isSkip || isNoMenu ? "is-skip" : ""
                }`}
                key={day.id}
              >
                <div className="summary-item__date">
                  <strong>{day.day}</strong>
                  <span>{day.date}</span>
                </div>
                <div className="summary-item__content">
                  <h2>{day.label}</h2>
                  <p>
                    {isSelected
                      ? selectedMeal?.title
                      : isNoMenu
                        ? "Sin menú establecido"
                        : isSkip
                        ? "No voy a comer este d\u00eda"
                        : "Pendiente de selecci\u00f3n"}
                  </p>
                  {isSelected && selectedMeal?.tag && <small>{selectedMeal.tag}</small>}
                  {isSelected && selection.garnish && (
                    <small className="summary-garnish">Guarnición: {selection.garnish}</small>
                  )}
                </div>
                <span className="summary-item__status">
                  <StatusIcon size={17} strokeWidth={1.8} />
                </span>
                <button
                  className="summary-item__edit"
                  type="button"
                  onClick={() => onEditDay(dayIndex)}
                >
                  Modificar
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {confirmed && (
        <div className="summary-success" role="status">
          <CheckCircle2 size={18} strokeWidth={1.8} />
          Almuerzos confirmados. Ya tenemos tu pedido semanal registrado.
        </div>
      )}

      {confirmError && (
        <div className="summary-warning" role="alert">
          <Ban size={18} strokeWidth={1.8} />
          <span>{confirmError}</span>
          <a
            href={`https://wa.me/?text=${encodeURIComponent("Hola De Botanas, necesito ayuda con mi pedido de viandas.")}`}
            target="_blank"
            rel="noreferrer"
          >
            Contactar soporte
          </a>
        </div>
      )}

      <label className="summary-notes">
        Aclaraciones
        <textarea
          rows="3"
          placeholder="Ej: sin sal, entregar en recepción, alergias, etc."
          value={orderNotes}
          onChange={(event) => setOrderNotes(event.target.value)}
        />
      </label>

      <div className="summary-actions">
        <button className="summary-confirm" type="button" onClick={handleFinalConfirm}>
          Confirmar almuerzos
        </button>
      </div>
    </section>
  );
}

function MealCard({ image, isSelected, meal, onOpenDetail, onSelect, variant }) {
  const displayImage = meal.image || image;
  const mealGarnishes = getMealGarnishes(meal);

  return (
    <button className={`meal-card meal-card--${variant}`} type="button" onClick={onSelect}>
      <img
        src={displayImage}
        alt=""
        aria-hidden="true"
        onClick={(event) => {
          event.stopPropagation();
          onOpenDetail();
        }}
      />
      <div className="meal-card__body">
        <h3>{meal.title}</h3>
        {meal.description && <p>{meal.description}</p>}
        <div className="meal-card__badges">
          <span>{meal.tag}</span>
          {mealGarnishes.length > 0 && <span>{mealGarnishes.join(" / ")}</span>}
        </div>
      </div>
      <i className={isSelected ? "is-selected" : ""} aria-hidden="true" />
    </button>
  );
}

function MealDetailModal({ image, meal, onClose, onSelect }) {
  const displayImage = meal.image || image;
  const mealGarnishes = getMealGarnishes(meal);

  return (
    <div className="meal-detail" role="dialog" aria-modal="true" onClick={onClose}>
      <article className="meal-detail__panel" onClick={(event) => event.stopPropagation()}>
        <button className="meal-detail__close" type="button" aria-label="Cerrar" onClick={onClose}>
          <X size={18} strokeWidth={1.8} />
        </button>
        <img src={displayImage} alt="" aria-hidden="true" />
        <div className="meal-detail__body">
          <span className="meal-detail__tag">{meal.tag}</span>
          <h2>{meal.title}</h2>
          <p>{meal.description}</p>
          <div className="meal-detail__facts">
            <span>
              <Info size={16} strokeWidth={1.7} />
              {meal.calories} kcal
            </span>
            {meal.vegetarian && <span>Vegetariano</span>}
            {meal.sinTacc && <span>Sin TACC</span>}
            {mealGarnishes.length > 0 && <span>Guarnición: {mealGarnishes.join(" / ")}</span>}
          </div>
          <h3>Ingredientes</h3>
          <p>{meal.ingredients}</p>
          <button type="button" onClick={onSelect}>
            Elegir este plato
          </button>
        </div>
      </article>
    </div>
  );
}

function AdminLoginScreen({
  adminCode,
  adminCodeError,
  setAdminCode,
  setAdminCodeError,
  onSubmitAdminCode
}) {
  return (
    <section className="admin-login-page">
      <form className="employee-modal__panel admin-login-card" onSubmit={onSubmitAdminCode}>
        <span className="employee-modal__kicker">Panel privado</span>
        <h2>Administrador</h2>
        <p>Ingresá el código interno para abrir el panel de gestión.</p>
        <label className="employee-modal__field">
          Código admin
          <input
            autoFocus
            type="password"
            placeholder="Código"
            value={adminCode}
            aria-invalid={adminCodeError ? "true" : "false"}
            onChange={(event) => {
              setAdminCode(event.target.value);
              setAdminCodeError("");
            }}
          />
        </label>
        {adminCodeError && <p className="employee-modal__error">{adminCodeError}</p>}
        <button className="employee-modal__submit" type="submit">
          Entrar al admin
        </button>
        <a className="employee-modal__support" href="/">
          Volver a la página
        </a>
      </form>
    </section>
  );
}

function App() {
  const [adminSettings, setAdminSettings] = useState(loadAdminSettings);
  const [orders, setOrders] = useState(loadStoredOrders);
  const [activeHeroImage, setActiveHeroImage] = useState(0);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [employeeCode, setEmployeeCode] = useState("");
  const [employeeCodeError, setEmployeeCodeError] = useState("");
  const [adminCode, setAdminCode] = useState("");
  const [adminCodeError, setAdminCodeError] = useState("");
  const [rememberEmployeeCode, setRememberEmployeeCode] = useState(true);
  const [employee, setEmployee] = useState(null);
  const isAdminPage = window.location.pathname === "/admin";
  const [isAdminAuthorized, setIsAdminAuthorized] = useState(
    () => window.sessionStorage.getItem(ADMIN_SESSION_STORAGE_KEY) === "true"
  );
  const orderingStatus = getOrderingStatus(adminSettings);

  useEffect(() => {
    if (heroImages.length < 2) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveHeroImage((current) => (current + 1) % heroImages.length);
    }, 4200);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const savedCode = window.localStorage.getItem(EMPLOYEE_CODE_STORAGE_KEY);

    if (savedCode) {
      setEmployeeCode(savedCode);
    }
  }, []);

  useEffect(() => {
    if (!rememberEmployeeCode) {
      window.localStorage.removeItem(EMPLOYEE_CODE_STORAGE_KEY);
      return;
    }

    if (employeeCode.trim()) {
      window.localStorage.setItem(EMPLOYEE_CODE_STORAGE_KEY, employeeCode.trim());
    }
  }, [employeeCode, rememberEmployeeCode]);

  useEffect(() => {
    if (!isCodeModalOpen) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsCodeModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isCodeModalOpen]);

  const handleSubmitCode = (event) => {
    event.preventDefault();

    const normalizedCode = employeeCode.trim().toUpperCase();
    const matchedEmployee = adminSettings.employees[normalizedCode];

    if (!matchedEmployee) {
      setEmployeeCodeError("Código incorrecto. Probá con el código asignado.");
      return;
    }

    if (rememberEmployeeCode) {
      window.localStorage.setItem(EMPLOYEE_CODE_STORAGE_KEY, normalizedCode);
    }

    setEmployee(matchedEmployee);
    setEmployeeCodeError("");
    setIsCodeModalOpen(false);
  };

  const handleSubmitAdminCode = (event) => {
    event.preventDefault();

    if (adminCode.trim() !== ADMIN_ACCESS_CODE) {
      setAdminCodeError("Código de administrador incorrecto.");
      return;
    }

    window.sessionStorage.setItem(ADMIN_SESSION_STORAGE_KEY, "true");
    setIsAdminAuthorized(true);
    setAdminCodeError("");
    setIsAdminModalOpen(false);

    if (!isAdminPage) {
      window.location.href = "/admin";
    }
  };

  const saveOrder = (order) => {
    const nextOrders = [order, ...orders];
    setOrders(nextOrders);
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(nextOrders));
  };

  return (
    <main className={`app-shell ${isAdminPage ? "app-shell--admin" : ""}`}>
      {isAdminPage && !isAdminAuthorized ? (
        <AdminLoginScreen
          adminCode={adminCode}
          adminCodeError={adminCodeError}
          setAdminCode={setAdminCode}
          setAdminCodeError={setAdminCodeError}
          onSubmitAdminCode={handleSubmitAdminCode}
        />
      ) : isAdminPage ? (
        <AdminDashboard
          orders={orders}
          settings={adminSettings}
          setSettings={setAdminSettings}
          defaultSettings={defaultAdminSettings}
          storageKey={ADMIN_SETTINGS_STORAGE_KEY}
        />
      ) : employee ? (
        <MenuScreen
          employee={employee}
          onSaveOrder={saveOrder}
          orderingStatus={orderingStatus}
          settings={adminSettings}
        />
      ) : (
        <HomeScreen
          adminCode={adminCode}
          adminCodeError={adminCodeError}
          activeHeroImage={activeHeroImage}
          employeeCode={employeeCode}
          employeeCodeError={employeeCodeError}
          isAdminModalOpen={isAdminModalOpen}
          isCodeModalOpen={isCodeModalOpen}
          rememberEmployeeCode={rememberEmployeeCode}
          setAdminCode={setAdminCode}
          setAdminCodeError={setAdminCodeError}
          setIsAdminModalOpen={setIsAdminModalOpen}
          setEmployeeCode={setEmployeeCode}
          setEmployeeCodeError={setEmployeeCodeError}
          setIsCodeModalOpen={setIsCodeModalOpen}
          setRememberEmployeeCode={setRememberEmployeeCode}
          settings={adminSettings}
          onSubmitAdminCode={handleSubmitAdminCode}
          onSubmitCode={handleSubmitCode}
        />
      )}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
