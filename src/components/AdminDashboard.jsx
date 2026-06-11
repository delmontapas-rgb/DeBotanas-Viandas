import React, { useState } from "react";
import { Plus, Save, Settings, Trash2, X } from "lucide-react";

const garnishOptions = ["Fritas", "Ensalada"];

function createMealId(title) {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${base || "plato"}-${Date.now().toString(36)}`;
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

function buildWeekDaysFromMonday(mondayValue) {
  const monday = parseLocalDate(mondayValue);
  const dayNames = [
    { id: "lunes", day: "LUN", label: "Lunes" },
    { id: "martes", day: "MAR", label: "Martes" },
    { id: "miercoles", day: "MIE", label: "Miércoles" },
    { id: "jueves", day: "JUE", label: "Jueves" },
    { id: "viernes", day: "VIE", label: "Viernes" }
  ];

  if (!monday) return dayNames.map((day) => ({ ...day, date: "" }));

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
  if (!monday) return null;

  const opensAt = addDays(monday, -4);
  opensAt.setHours(0, 0, 0, 0);

  const closesAt = new Date(monday);
  closesAt.setHours(9, 0, 0, 0);

  return { opensAt, closesAt };
}

function formatDateTime(date) {
  return date.toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function getMealGarnishes(meal) {
  return Array.isArray(meal.garnishOptions) ? meal.garnishOptions : garnishOptions;
}

export default function AdminDashboard({ defaultSettings, orders = [], setSettings, settings, storageKey }) {
  const [draftSettings, setDraftSettings] = useState(() => {
    const targetWeekMonday = settings.targetWeekMonday || defaultSettings.targetWeekMonday;
    const generatedWeekDays = targetWeekMonday
      ? mergeWeekDaySettings(buildWeekDaysFromMonday(targetWeekMonday), settings.weekDays)
      : settings.weekDays;

    return {
      ...settings,
      targetWeekMonday,
      weekDays: generatedWeekDays,
      meals: settings.meals.map((meal) => {
        if (meal.section !== "main" || meal.days?.length) return meal;
        return { ...meal, days: generatedWeekDays.map((day) => day.id) };
      })
    };
  });
  const [saveStatus, setSaveStatus] = useState("");
  const [activeWeekDayIndex, setActiveWeekDayIndex] = useState(0);
  const [editingMealIndex, setEditingMealIndex] = useState(null);
  const [isFixedMenuOpen, setIsFixedMenuOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);

  const orderWindow = getOrderWindow(draftSettings.targetWeekMonday);
  const activeWeekDay = draftSettings.weekDays[activeWeekDayIndex] || draftSettings.weekDays[0];
  const activeDayMainMeals = draftSettings.meals
    .map((meal, index) => ({ ...meal, mealIndex: index }))
    .filter((meal) => meal.section === "main" && meal.days?.includes(activeWeekDay?.id));
  const editingMeal = editingMealIndex === null ? null : draftSettings.meals[editingMealIndex];

  const updateTargetWeekMonday = (value) => {
    setDraftSettings((current) => ({
      ...current,
      targetWeekMonday: value,
      weekDays: mergeWeekDaySettings(buildWeekDaysFromMonday(value), current.weekDays)
    }));
  };

  const updateActiveDayNoMenu = (isChecked) => {
    setDraftSettings((current) => ({
      ...current,
      weekDays: current.weekDays.map((day, index) =>
        index === activeWeekDayIndex ? { ...day, noMenu: isChecked } : day
      )
    }));
  };

  const updateMeal = (index, field, value) => {
    setDraftSettings((current) => ({
      ...current,
      meals: current.meals.map((meal, mealIndex) =>
        mealIndex === index ? { ...meal, [field]: value } : meal
      )
    }));
  };

  const updateMealPhoto = (index, file) => {
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        const maxWidth = 1200;
        const scale = Math.min(1, maxWidth / image.width);
        const width = Math.round(image.width * scale);
        const height = Math.round(image.height * scale);
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        canvas.width = width;
        canvas.height = height;
        context.drawImage(image, 0, 0, width, height);

        updateMeal(index, "image", canvas.toDataURL("image/jpeg", 0.82));
      };

      image.src = reader.result;
    };

    reader.readAsDataURL(file);
  };

  const updateMealGarnish = (index, garnish, isChecked) => {
    setDraftSettings((current) => ({
      ...current,
      meals: current.meals.map((meal, mealIndex) => {
        if (mealIndex !== index) return meal;

        const currentGarnishes = getMealGarnishes(meal);
        const nextGarnishes = isChecked
          ? [...new Set([...currentGarnishes, garnish])]
          : currentGarnishes.filter((item) => item !== garnish);

        return {
          ...meal,
          garnishOptions: nextGarnishes
        };
      })
    }));
  };

  const renderCompactMealFields = (meal, index) => (
    <>
      <div className="admin-meal-compact-grid">
        <label>
          Nombre
          <input value={meal.title} onChange={(event) => updateMeal(index, "title", event.target.value)} />
        </label>
        <label>
          Calorias
          <input
            type="number"
            value={meal.calories}
            onChange={(event) => updateMeal(index, "calories", Number(event.target.value))}
          />
        </label>
      </div>
      <label>
        Descripcion
        <textarea
          rows="2"
          value={meal.description || ""}
          onChange={(event) => {
            updateMeal(index, "description", event.target.value);
            updateMeal(index, "ingredients", event.target.value);
          }}
        />
      </label>
      <div className="admin-photo-field">
        <div className="admin-photo-preview">
          {meal.image ? <img src={meal.image} alt="" /> : <span>Foto</span>}
        </div>
        <label>
          Foto del plato
          <input
            accept="image/*"
            type="file"
            onChange={(event) => updateMealPhoto(index, event.target.files?.[0])}
          />
        </label>
      </div>
      <div className="admin-checks">
        <label>
          <input
            type="checkbox"
            checked={meal.vegetarian}
            onChange={(event) => {
              updateMeal(index, "vegetarian", event.target.checked);
              if (event.target.checked) updateMeal(index, "tag", "Vegetariano");
            }}
          />
          Vegetariano
        </label>
        <label>
          <input
            type="checkbox"
            checked={meal.sinTacc}
            onChange={(event) => updateMeal(index, "sinTacc", event.target.checked)}
          />
          Sin TACC
        </label>
      </div>
      <div className="admin-garnish-box">
        <span>Guarniciones disponibles</span>
        <div className="admin-checks">
          {garnishOptions.map((garnish) => (
            <label key={garnish}>
              <input
                type="checkbox"
                checked={getMealGarnishes(meal).includes(garnish)}
                onChange={(event) => updateMealGarnish(index, garnish, event.target.checked)}
              />
              {garnish}
            </label>
          ))}
        </div>
      </div>
    </>
  );

  const addMeal = () => {
    const title = "Nuevo plato";
    const nextIndex = draftSettings.meals.length;

    setDraftSettings((current) => ({
      ...current,
      meals: [
        ...current.meals,
        {
          id: createMealId(title),
          section: "fixed",
          title,
          description: "Descripcion breve del plato",
          tag: "Proteico",
          vegetarian: false,
          sinTacc: false,
          calories: 500,
          ingredients: "Descripcion breve del plato",
          garnishOptions,
          image: ""
        }
      ]
    }));
    setEditingMealIndex(nextIndex);
  };

  const addMainMealForDay = () => {
    const title = `Principal ${activeWeekDay?.label || ""}`.trim();
    const nextIndex = draftSettings.meals.length;

    setDraftSettings((current) => ({
      ...current,
      meals: [
        ...current.meals,
        {
          id: createMealId(title),
          section: "main",
          days: [activeWeekDay.id],
          title,
          description: "Descripcion breve del plato principal",
          tag: "Proteico",
          vegetarian: false,
          sinTacc: false,
          calories: 500,
          ingredients: "Descripcion breve del plato principal",
          garnishOptions,
          image: ""
        }
      ]
    }));
    setEditingMealIndex(nextIndex);
  };

  const removeMeal = (index) => {
    setDraftSettings((current) => ({
      ...current,
      meals: current.meals.filter((_, mealIndex) => mealIndex !== index)
    }));
    setEditingMealIndex(null);
  };

  const editMainMealForActiveDay = (meal) => {
    const mealDays = meal.days || [];

    if (meal.section !== "main" || mealDays.length <= 1) {
      setEditingMealIndex(meal.mealIndex);
      return;
    }

    const clonedMeal = {
      ...meal,
      id: createMealId(`${meal.title}-${activeWeekDay.id}`),
      days: [activeWeekDay.id]
    };
    delete clonedMeal.mealIndex;

    setDraftSettings((current) => {
      const nextMeals = current.meals.map((currentMeal, index) => {
        if (index !== meal.mealIndex) return currentMeal;

        return {
          ...currentMeal,
          days: currentMeal.days.filter((dayId) => dayId !== activeWeekDay.id)
        };
      });

      return {
        ...current,
        meals: [...nextMeals, clonedMeal]
      };
    });
    setEditingMealIndex(draftSettings.meals.length);
  };

  const saveAdminSettings = () => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(draftSettings));
      setSettings(draftSettings);
      setSaveStatus("Cambios guardados en este dispositivo.");
      window.setTimeout(() => setSaveStatus(""), 2800);
    } catch {
      setSaveStatus("No se pudo guardar la imagen. Probá con una foto más liviana.");
    }
  };

  const resetAdminSettings = () => {
    window.localStorage.removeItem(storageKey);
    setDraftSettings(defaultSettings);
    setSettings(defaultSettings);
    setSaveStatus("Configuracion restaurada.");
  };

  return (
    <section className="admin-page" aria-label="Panel administrador">
      <header className="admin-hero">
        <span className="admin-kicker">
          <Settings size={15} strokeWidth={1.8} /> Admin De Botanas
        </span>
        <h1>Panel de gestion</h1>
        <p>Organiza la semana y los platos del menu desde una sola pantalla.</p>
        <div className="admin-actions-top">
          <a href="/">Ver pagina</a>
          <button type="button" onClick={() => setIsOrdersOpen((current) => !current)}>
            Ver pedidos ({orders.length})
          </button>
          <button type="button" onClick={saveAdminSettings}>
            <Save size={15} strokeWidth={1.8} /> Guardar cambios
          </button>
        </div>
        {saveStatus && <p className="admin-save-status">{saveStatus}</p>}
      </header>

      {isOrdersOpen && (
        <section className="admin-card admin-orders-card">
          <div className="admin-card-title admin-card-title--inline">
            <div>
              <h2>Pedidos recibidos</h2>
              <p>Registro interno de pedidos confirmados desde este navegador.</p>
            </div>
          </div>
          {orders.length === 0 ? (
            <div className="admin-empty-state">Todavía no hay pedidos confirmados.</div>
          ) : (
            <div className="admin-orders-list">
              {orders.map((order) => (
                <article className="admin-order" key={order.id}>
                  <div className="admin-order__head">
                    <div>
                      <strong>{order.employee?.name || "Sin nombre"}</strong>
                      <span>{order.employee?.company || "Empresa"} · {new Date(order.createdAt).toLocaleString("es-AR")}</span>
                    </div>
                  </div>
                  <div className="admin-order__days">
                    {order.selections?.map((selection) => (
                      <div className="admin-order__day" key={selection.dayId}>
                        <b>{selection.day} {selection.date}</b>
                        <p>
                          {selection.status === "selected"
                            ? selection.mealTitle
                            : selection.status === "skip"
                              ? "No come"
                              : selection.status === "no-menu"
                                ? "Sin menu establecido"
                                : "Pendiente"}
                        </p>
                        {selection.garnish && <small>Guarnición: {selection.garnish}</small>}
                      </div>
                    ))}
                  </div>
                  {order.notes && (
                    <p className="admin-order__notes">
                      <b>Aclaraciones:</b> {order.notes}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
          <p className="admin-note">
            Importante: esta bandeja interna usa almacenamiento del navegador. Para recibir pedidos de todos los celulares en un mismo panel hay que conectar una base de datos.
          </p>
        </section>
      )}

      <section className="admin-card">
        <div className="admin-card-title admin-card-title--inline">
          <div>
            <h2>Semana de pedidos</h2>
            <p>Selecciona solo el lunes de la semana. El resto se arma automaticamente.</p>
          </div>
        </div>
        <div className="admin-week-builder">
          <div className="admin-week-automation">
            <label className="admin-week-date-control">
              <span>Lunes de la semana del menu</span>
              <input
                type="date"
                value={draftSettings.targetWeekMonday || ""}
                onChange={(event) => updateTargetWeekMonday(event.target.value)}
              />
            </label>
            {orderWindow && (
              <div className="admin-order-window">
                <span>Ventana de seleccion</span>
                <strong>Abre: {formatDateTime(orderWindow.opensAt)}</strong>
                <strong>Cierra: {formatDateTime(orderWindow.closesAt)}</strong>
                <small>El personal puede elegir desde el jueves anterior hasta el lunes a las 9:00.</small>
              </div>
            )}
          </div>
          <div className="admin-week-strip">
            {draftSettings.weekDays.map((day, index) => (
              <button
                className={index === activeWeekDayIndex ? "is-selected" : "is-generated"}
                type="button"
                onClick={() => setActiveWeekDayIndex(index)}
                key={day.id}
              >
                <strong>{day.day}</strong>
                <span>{day.date || "Sin fecha"}</span>
                <small>{day.label}</small>
                {day.noMenu && <em>Sin menu</em>}
              </button>
            ))}
          </div>
          {activeWeekDay && (
            <section className="admin-day-main-panel">
              <label className="admin-no-menu-toggle">
                <input
                  type="checkbox"
                  checked={Boolean(activeWeekDay.noMenu)}
                  onChange={(event) => updateActiveDayNoMenu(event.target.checked)}
                />
                <span>
                  No menú hoy
                  <small>El cliente verá un aviso y contacto por WhatsApp.</small>
                </span>
              </label>
              <div className="admin-card-title admin-card-title--inline">
                <div>
                  <h2>Principales del {activeWeekDay.label}</h2>
                  <p>Primero carga las opciones destacadas para este dia.</p>
                </div>
                <button className="admin-add" type="button" onClick={addMainMealForDay}>
                  <Plus size={15} strokeWidth={1.9} /> Agregar principal
                </button>
              </div>

              {activeDayMainMeals.length === 0 ? (
                <div className="admin-empty-state">
                  Todavia no hay platos principales para {activeWeekDay.label}.
                </div>
              ) : (
                <div className="admin-meals admin-meals--day">
                  {activeDayMainMeals.map((meal) => (
                    <AdminMealTile
                      meal={meal}
                      onEdit={() => editMainMealForActiveDay(meal)}
                      key={meal.id}
                    />
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      </section>

      <section className="admin-card">
        <div className="admin-card-title admin-card-title--inline">
          <div>
            <h2>Menu fijo</h2>
            <p>Opciones que aparecen todos los dias como alternativas permanentes.</p>
          </div>
          <button
            className="admin-add"
            type="button"
            onClick={() => setIsFixedMenuOpen((current) => !current)}
          >
            {isFixedMenuOpen ? "Contraer" : "Seleccionar"}
          </button>
        </div>
        {isFixedMenuOpen && (
          <>
            <div className="admin-collapse-actions">
              <button className="admin-add" type="button" onClick={addMeal}>
                <Plus size={15} strokeWidth={1.9} /> Plato fijo
              </button>
            </div>
            <div className="admin-meals">
              {draftSettings.meals.map((meal, index) => meal.section === "fixed" && (
                <AdminMealTile
                  meal={meal}
                  onEdit={() => setEditingMealIndex(index)}
                  key={meal.id}
                />
              ))}
            </div>
          </>
        )}
      </section>

      {editingMeal && (
        <div className="admin-meal-modal" role="dialog" aria-modal="true" onClick={() => setEditingMealIndex(null)}>
          <article className="admin-meal-modal__panel" onClick={(event) => event.stopPropagation()}>
            <div className="admin-meal-modal__head">
              <div>
                <span>{editingMeal.section === "main" ? "Plato principal" : "Menu fijo"}</span>
                <h2>Editar plato</h2>
              </div>
              <button type="button" aria-label="Cerrar" onClick={() => setEditingMealIndex(null)}>
                <X size={18} strokeWidth={1.8} />
              </button>
            </div>
            {renderCompactMealFields(editingMeal, editingMealIndex)}
            <div className="admin-meal-modal__actions">
              <button type="button" onClick={() => removeMeal(editingMealIndex)}>
                <Trash2 size={15} strokeWidth={1.8} /> Eliminar
              </button>
              <button type="button" onClick={() => setEditingMealIndex(null)}>
                Guardar y cerrar
              </button>
            </div>
          </article>
        </div>
      )}

      <div className="admin-bottom-actions">
        <button type="button" onClick={resetAdminSettings}>Restaurar demo</button>
      </div>

      <p className="admin-note">
        Nota: esta primera version guarda la configuracion en este navegador. Para produccion real,
        el siguiente paso es conectarlo a una base de datos para que los cambios se vean en todos los dispositivos.
      </p>
    </section>
  );
}

function AdminMealTile({ meal, onEdit }) {
  return (
    <button className="admin-meal-tile" type="button" onClick={onEdit}>
      <div className="admin-meal-tile__image">
        {meal.image ? <img src={meal.image} alt="" /> : <span>Foto</span>}
      </div>
      <div className="admin-meal-tile__body">
        <h3>{meal.title}</h3>
        <p>{meal.description || "Sin descripcion"}</p>
        <div className="admin-meal-tile__meta">
          <span>{meal.calories} kcal</span>
          {meal.vegetarian && <span>Vegetariano</span>}
          {meal.sinTacc && <span>Sin TACC</span>}
          {getMealGarnishes(meal).length > 0 && <span>{getMealGarnishes(meal).join(" / ")}</span>}
        </div>
      </div>
    </button>
  );
}
