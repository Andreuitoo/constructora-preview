'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({});

  // Calculadora state
  const [calcStep, setCalcStep] = useState(1);
  const [calcData, setCalcData] = useState({
    tipoProyecto: '',
    metrosCuadrados: '',
    calidad: '',
    zona: '',
    extras: [] as string[]
  });
  const [presupuesto, setPresupuesto] = useState({ min: 0, max: 0 });

  // Galería state
  const [filtroActivo, setFiltroActivo] = useState('todos');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[id^="section-"]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const servicios = [
    {
      icono: '🏠',
      titulo: 'Reformas Integrales',
      descripcion: 'Transformación completa de tu hogar con diseño personalizado',
      proceso: ['Diseño', 'Presupuesto', 'Obra', 'Entrega'],
      desde: '15.000€'
    },
    {
      icono: '👨‍🍳',
      titulo: 'Cocinas y Baños',
      descripcion: 'Espacios funcionales con las últimas tendencias',
      proceso: ['Medición', 'Diseño 3D', 'Ejecución', 'Instalación'],
      desde: '8.000€'
    },
    {
      icono: '🏢',
      titulo: 'Fachadas',
      descripcion: 'Renovación exterior con materiales de calidad',
      proceso: ['Inspección', 'Proyecto', 'Licencias', 'Obra'],
      desde: '12.000€'
    },
    {
      icono: '🏗️',
      titulo: 'Obra Nueva',
      descripcion: 'Tu proyecto desde cero con seguimiento digital',
      proceso: ['Proyecto', 'Licencias', 'Construcción', 'Entrega'],
      desde: '120.000€'
    },
    {
      icono: '🏛️',
      titulo: 'Rehabilitación',
      descripcion: 'Recuperamos edificios manteniendo su esencia',
      proceso: ['Estudio', 'Proyecto', 'Subvenciones', 'Obra'],
      desde: '25.000€'
    }
  ];

  const proyectos = [
    {
      titulo: 'Reforma Integral Palma',
      tipo: 'reforma',
      antes: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80',
      despues: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      metros: '120m²',
      duracion: '4 meses',
      presupuesto: '45.000€'
    },
    {
      titulo: 'Cocina Moderna Santanyí',
      tipo: 'cocina',
      antes: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80',
      despues: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
      metros: '25m²',
      duracion: '1 mes',
      presupuesto: '12.500€'
    },
    {
      titulo: 'Fachada Edificio Centro',
      tipo: 'fachada',
      antes: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80',
      despues: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
      metros: '450m²',
      duracion: '2 meses',
      presupuesto: '32.000€'
    },
    {
      titulo: 'Baño de Diseño',
      tipo: 'cocina',
      antes: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80',
      despues: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&q=80',
      metros: '15m²',
      duracion: '3 semanas',
      presupuesto: '9.800€'
    },
    {
      titulo: 'Casa Nueva Cala d\'Or',
      tipo: 'obra-nueva',
      antes: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
      despues: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
      metros: '280m²',
      duracion: '10 meses',
      presupuesto: '350.000€'
    },
    {
      titulo: 'Rehabilitación Finca',
      tipo: 'rehabilitacion',
      antes: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80',
      despues: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
      metros: '320m²',
      duracion: '8 meses',
      presupuesto: '180.000€'
    }
  ];

  const proyectosFiltrados = filtroActivo === 'todos'
    ? proyectos
    : proyectos.filter(p => p.tipo === filtroActivo);

  const calcularPresupuesto = () => {
    const { tipoProyecto, metrosCuadrados, calidad, extras } = calcData;

    let precioM2Base = 0;
    switch (tipoProyecto) {
      case 'reforma': precioM2Base = 600; break;
      case 'cocina': precioM2Base = 800; break;
      case 'bano': precioM2Base = 900; break;
      case 'fachada': precioM2Base = 400; break;
      case 'obra-nueva': precioM2Base = 1200; break;
      case 'rehabilitacion': precioM2Base = 700; break;
    }

    let multiplicador = 1;
    switch (calidad) {
      case 'estandar': multiplicador = 0.85; break;
      case 'media': multiplicador = 1; break;
      case 'premium': multiplicador = 1.3; break;
      case 'lujo': multiplicador = 1.6; break;
    }

    const metros = parseInt(metrosCuadrados) || 0;
    const baseTotal = precioM2Base * metros * multiplicador;

    let extrasTotal = 0;
    extras.forEach(extra => {
      switch (extra) {
        case 'diseno': extrasTotal += baseTotal * 0.08; break;
        case 'domotica': extrasTotal += 3500; break;
        case 'climatizacion': extrasTotal += metros * 80; break;
        case 'piscina': extrasTotal += 25000; break;
      }
    });

    const total = baseTotal + extrasTotal;
    setPresupuesto({
      min: Math.round(total * 0.9),
      max: Math.round(total * 1.1)
    });
  };

  const nextCalcStep = () => {
    if (calcStep < 4) setCalcStep(calcStep + 1);
    if (calcStep === 4) calcularPresupuesto();
  };

  return (
    <>
      <main className="min-h-screen bg-[#FAFAF9] text-[#1F1F1F]">
        {/* HEADER */}
        <header
          className="fixed w-full z-50 transition-all duration-500"
          style={{
            background: scrollY > 50
              ? 'rgba(250, 250, 249, 0.95)'
              : 'rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(12px)',
            borderBottom: scrollY > 50 ? '1px solid rgba(0,0,0,0.1)' : 'none'
          }}
        >
          <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">
            <div
              className="font-bold text-xl tracking-tight"
              style={{
                color: scrollY > 50 ? '#1F1F1F' : '#FFFFFF',
                fontFamily: 'DM Sans, sans-serif'
              }}
            >
              Construcciones Playa Cala Santanyí
            </div>

            <nav className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
              {['Servicios', 'Proyectos', 'Calculadora', 'Contacto'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="transition-colors duration-300"
                  style={{
                    color: scrollY > 50 ? '#6B7280' : '#E5E7EB',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#10B981'}
                  onMouseLeave={(e) => e.currentTarget.style.color = scrollY > 50 ? '#6B7280' : '#E5E7EB'}
                >
                  {item}
                </a>
              ))}
            </nav>

            <button className="bg-gradient-to-r from-[#10B981] to-[#059669] text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105 active:scale-95 text-sm">
              Portal Cliente
            </button>
          </div>
        </header>

        {/* HERO */}
        <section className="relative h-screen flex items-center overflow-hidden">
          <div
            className="absolute inset-0"
            style={{ transform: `translateY(${scrollY * 0.5}px)` }}
          >
            <img
              src="/pontas.jpg"
              alt="Construcción de calidad en Mallorca"
              className="w-full h-full object-cover scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-emerald-900/40"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-3xl animate-fadeInUp">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-8">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-white text-sm font-medium">Sistema de seguimiento en tiempo real</span>
              </div>

              <h1
                className="text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] mb-8"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Construimos espacios<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                  que duran generaciones
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed max-w-2xl">
                Reformas, obra nueva y rehabilitación en Mallorca.
                Con transparencia total y seguimiento digital de tu proyecto.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#calculadora"
                  className="group bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8 py-5 rounded-xl font-semibold transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
                >
                  <span>Calcula tu presupuesto</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>

                <a
                  href="#proyectos"
                  className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-8 py-5 rounded-xl font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300"
                >
                  Ver proyectos
                </a>
              </div>
            </div>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </section>

        {/* SERVICIOS */}
        <section id="section-servicios" className="py-32 px-6 max-w-7xl mx-auto">
          <div className={`transition-all duration-1000 ${isVisible['section-servicios'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center mb-20">
              <span className="inline-block text-emerald-600 font-semibold text-sm uppercase tracking-[0.2em] mb-4">
                Qué Hacemos
              </span>
              <h2
                className="text-5xl md:text-6xl font-bold mb-6"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Nuestros Servicios
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Soluciones completas de construcción con seguimiento digital en cada fase
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {servicios.map((servicio, idx) => (
                <div
                  key={idx}
                  className="group bg-white p-8 rounded-3xl border border-gray-200 hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500 hover:-translate-y-2"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-500">
                    {servicio.icono}
                  </div>

                  <h3
                    className="text-2xl font-bold mb-4 group-hover:text-emerald-600 transition-colors"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {servicio.titulo}
                  </h3>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {servicio.descripcion}
                  </p>

                  <div className="mb-6">
                    <div className="text-sm font-semibold text-gray-700 mb-3">Proceso:</div>
                    <div className="flex flex-wrap gap-2">
                      {servicio.proceso.map((paso, i) => (
                        <span key={i} className="text-xs px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full font-medium">
                          {i + 1}. {paso}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Desde</div>
                      <div className="text-2xl font-bold text-emerald-600">{servicio.desde}</div>
                    </div>
                    <button className="text-emerald-600 font-semibold hover:gap-3 flex items-center gap-2 transition-all group">
                      <span>Ver más</span>
                      <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CALCULADORA DE PRESUPUESTO */}
        <section id="section-calculadora" className="py-32 px-6 bg-gradient-to-br from-gray-50 to-emerald-50/30">
          <div className={`max-w-5xl mx-auto transition-all duration-1000 ${isVisible['section-calculadora'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 rounded-full mb-6">
                <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                <span className="text-emerald-700 font-semibold text-sm">Calculadora Inteligente</span>
              </div>

              <h2
                className="text-5xl md:text-6xl font-bold mb-6"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Presupuesto Estimado<br />
                <span className="text-emerald-600">en 2 Minutos</span>
              </h2>
              <p className="text-xl text-gray-600">
                Sin compromiso. Cálculo basado en más de 50 proyectos reales.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl shadow-emerald-500/10 p-8 md:p-12 border border-gray-100">
              {/* Progress bar */}
              <div className="mb-12">
                <div className="flex justify-between mb-3">
                  {[1, 2, 3, 4, 5].map((step) => (
                    <div key={step} className="flex items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${step <= calcStep
                            ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/50'
                            : 'bg-gray-200 text-gray-500'
                          }`}
                      >
                        {step}
                      </div>
                      {step < 5 && (
                        <div
                          className={`h-1 w-12 md:w-24 mx-2 transition-all duration-300 ${step < calcStep ? 'bg-emerald-500' : 'bg-gray-200'
                            }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="text-sm text-gray-500 text-center">
                  Paso {calcStep} de 5
                </div>
              </div>

              {/* Step 1: Tipo de proyecto */}
              {calcStep === 1 && (
                <div className="animate-fadeInUp">
                  <h3 className="text-2xl font-bold mb-6">¿Qué tipo de proyecto necesitas?</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { id: 'reforma', label: 'Reforma Integral', icon: '🏠' },
                      { id: 'cocina', label: 'Cocina', icon: '👨‍🍳' },
                      { id: 'bano', label: 'Baño', icon: '🛁' },
                      { id: 'fachada', label: 'Fachada', icon: '🏢' },
                      { id: 'obra-nueva', label: 'Obra Nueva', icon: '🏗️' },
                      { id: 'rehabilitacion', label: 'Rehabilitación', icon: '🏛️' },
                    ].map((tipo) => (
                      <button
                        key={tipo.id}
                        onClick={() => setCalcData({ ...calcData, tipoProyecto: tipo.id })}
                        className={`p-6 rounded-2xl border-2 transition-all duration-300 text-left ${calcData.tipoProyecto === tipo.id
                            ? 'border-emerald-500 bg-emerald-50 shadow-lg shadow-emerald-500/20'
                            : 'border-gray-200 hover:border-emerald-300 hover:shadow-md'
                          }`}
                      >
                        <div className="text-4xl mb-3">{tipo.icon}</div>
                        <div className="font-semibold">{tipo.label}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Metros cuadrados */}
              {calcStep === 2 && (
                <div className="animate-fadeInUp">
                  <h3 className="text-2xl font-bold mb-6">¿Cuántos metros cuadrados?</h3>
                  <div className="max-w-md mx-auto">
                    <input
                      type="number"
                      value={calcData.metrosCuadrados}
                      onChange={(e) => setCalcData({ ...calcData, metrosCuadrados: e.target.value })}
                      placeholder="Ej: 85"
                      className="w-full text-4xl font-bold text-center p-6 border-2 border-gray-200 rounded-2xl focus:border-emerald-500 focus:outline-none transition-colors"
                    />
                    <div className="text-center text-gray-500 mt-4">metros cuadrados (m²)</div>

                    <div className="grid grid-cols-4 gap-3 mt-8">
                      {[30, 50, 80, 100, 120, 150, 200, 250].map((m) => (
                        <button
                          key={m}
                          onClick={() => setCalcData({ ...calcData, metrosCuadrados: m.toString() })}
                          className="px-4 py-3 bg-gray-100 hover:bg-emerald-50 hover:text-emerald-600 rounded-xl font-semibold transition-colors"
                        >
                          {m}m²
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Calidad */}
              {calcStep === 3 && (
                <div className="animate-fadeInUp">
                  <h3 className="text-2xl font-bold mb-6">¿Qué nivel de calidades buscas?</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      { id: 'estandar', label: 'Estándar', desc: 'Buena calidad, materiales básicos', icon: '⭐' },
                      { id: 'media', label: 'Media', desc: 'Calidad superior, acabados de nivel', icon: '⭐⭐' },
                      { id: 'premium', label: 'Premium', desc: 'Alta gama, materiales seleccionados', icon: '⭐⭐⭐' },
                      { id: 'lujo', label: 'Lujo', desc: 'Exclusivo, marcas de diseño', icon: '⭐⭐⭐⭐' },
                    ].map((calidad) => (
                      <button
                        key={calidad.id}
                        onClick={() => setCalcData({ ...calcData, calidad: calidad.id })}
                        className={`p-6 rounded-2xl border-2 transition-all duration-300 text-left ${calcData.calidad === calidad.id
                            ? 'border-emerald-500 bg-emerald-50 shadow-lg shadow-emerald-500/20'
                            : 'border-gray-200 hover:border-emerald-300 hover:shadow-md'
                          }`}
                      >
                        <div className="text-2xl mb-2">{calidad.icon}</div>
                        <div className="font-bold text-lg mb-1">{calidad.label}</div>
                        <div className="text-sm text-gray-600">{calidad.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4: Extras */}
              {calcStep === 4 && (
                <div className="animate-fadeInUp">
                  <h3 className="text-2xl font-bold mb-6">¿Algún extra? (opcional)</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      { id: 'diseno', label: 'Diseño 3D personalizado', desc: '+8% del presupuesto', icon: '🎨' },
                      { id: 'domotica', label: 'Domótica / Smart Home', desc: '+3.500€', icon: '🏡' },
                      { id: 'climatizacion', label: 'Climatización completa', desc: '+80€/m²', icon: '❄️' },
                      { id: 'piscina', label: 'Piscina', desc: '+25.000€', icon: '🏊' },
                    ].map((extra) => {
                      const isSelected = calcData.extras.includes(extra.id);
                      return (
                        <button
                          key={extra.id}
                          onClick={() => {
                            if (isSelected) {
                              setCalcData({
                                ...calcData,
                                extras: calcData.extras.filter(e => e !== extra.id)
                              });
                            } else {
                              setCalcData({
                                ...calcData,
                                extras: [...calcData.extras, extra.id]
                              });
                            }
                          }}
                          className={`p-6 rounded-2xl border-2 transition-all duration-300 text-left ${isSelected
                              ? 'border-emerald-500 bg-emerald-50 shadow-lg shadow-emerald-500/20'
                              : 'border-gray-200 hover:border-emerald-300 hover:shadow-md'
                            }`}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="text-3xl">{extra.icon}</div>
                            {isSelected && (
                              <svg className="w-6 h-6 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                          <div className="font-bold mb-1">{extra.label}</div>
                          <div className="text-sm text-gray-600">{extra.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 5: Resultado */}
              {calcStep === 5 && presupuesto.min > 0 && (
                <div className="animate-fadeInUp text-center">
                  <div className="mb-8">
                    <svg className="w-20 h-20 mx-auto text-emerald-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="text-3xl font-bold mb-2">Tu presupuesto estimado</h3>
                    <p className="text-gray-600">Basado en proyectos reales similares</p>
                  </div>

                  <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-12 mb-8">
                    <div className="text-6xl font-bold text-emerald-600 mb-3">
                      {presupuesto.min.toLocaleString('es-ES')}€ - {presupuesto.max.toLocaleString('es-ES')}€
                    </div>
                    <div className="text-gray-600 text-lg">Precio orientativo</div>

                    <div className="mt-8 pt-8 border-t border-emerald-200">
                      <div className="grid grid-cols-2 gap-6 text-left max-w-md mx-auto">
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Tipo proyecto</div>
                          <div className="font-semibold capitalize">{calcData.tipoProyecto}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Metros</div>
                          <div className="font-semibold">{calcData.metrosCuadrados}m²</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Calidad</div>
                          <div className="font-semibold capitalize">{calcData.calidad}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Extras</div>
                          <div className="font-semibold">{calcData.extras.length || 'Ninguno'}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      onClick={() => {
                        setCalcStep(1);
                        setCalcData({ tipoProyecto: '', metrosCuadrados: '', calidad: '', zona: '', extras: [] });
                        setPresupuesto({ min: 0, max: 0 });
                      }}
                      className="px-8 py-4 border-2 border-gray-300 rounded-xl font-semibold hover:border-emerald-500 hover:text-emerald-600 transition-colors"
                    >
                      Calcular otro
                    </button>
                    <a
                      href="#contacto"
                      className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-emerald-500/40 transition-all"
                    >
                      Solicitar presupuesto detallado
                    </a>
                  </div>

                  <p className="text-sm text-gray-500 mt-6">
                    * Este es un cálculo estimado. El presupuesto final puede variar según características específicas del proyecto.
                  </p>
                </div>
              )}

              {/* Botones de navegación */}
              {calcStep < 5 && (
                <div className="flex gap-4 mt-12">
                  {calcStep > 1 && (
                    <button
                      onClick={() => setCalcStep(calcStep - 1)}
                      className="px-8 py-4 border-2 border-gray-300 rounded-xl font-semibold hover:border-emerald-500 hover:text-emerald-600 transition-colors"
                    >
                      ← Anterior
                    </button>
                  )}
                  <button
                    onClick={nextCalcStep}
                    disabled={
                      (calcStep === 1 && !calcData.tipoProyecto) ||
                      (calcStep === 2 && !calcData.metrosCuadrados) ||
                      (calcStep === 3 && !calcData.calidad)
                    }
                    className="flex-1 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-emerald-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {calcStep === 4 ? 'Ver presupuesto →' : 'Siguiente →'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* GALERÍA ANTES/DESPUÉS */}
        <section id="section-proyectos" className="py-32 px-6 max-w-7xl mx-auto">
          <div className={`transition-all duration-1000 ${isVisible['section-proyectos'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center mb-16">
              <span className="inline-block text-emerald-600 font-semibold text-sm uppercase tracking-[0.2em] mb-4">
                Portfolio
              </span>
              <h2
                className="text-5xl md:text-6xl font-bold mb-6"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Proyectos Realizados
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
                Descubre la transformación de cada proyecto con resultados reales
              </p>

              {/* Filtros */}
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  { id: 'todos', label: 'Todos' },
                  { id: 'reforma', label: 'Reformas' },
                  { id: 'cocina', label: 'Cocinas y Baños' },
                  { id: 'fachada', label: 'Fachadas' },
                  { id: 'obra-nueva', label: 'Obra Nueva' },
                  { id: 'rehabilitacion', label: 'Rehabilitación' },
                ].map((filtro) => (
                  <button
                    key={filtro.id}
                    onClick={() => setFiltroActivo(filtro.id)}
                    className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${filtroActivo === filtro.id
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                      }`}
                  >
                    {filtro.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {proyectosFiltrados.map((proyecto, idx) => (
                <div
                  key={idx}
                  className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  {/* Antes/Después slider */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                    <div className="absolute inset-0 grid grid-cols-2">
                      <div className="relative overflow-hidden">
                        <img
                          src={proyecto.antes}
                          alt={`${proyecto.titulo} - Antes`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 left-4 px-3 py-1.5 bg-red-500 text-white text-xs font-bold rounded-full">
                          ANTES
                        </div>
                      </div>
                      <div className="relative overflow-hidden">
                        <img
                          src={proyecto.despues}
                          alt={`${proyecto.titulo} - Después`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 right-4 px-3 py-1.5 bg-emerald-500 text-white text-xs font-bold rounded-full">
                          DESPUÉS
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      {proyecto.titulo}
                    </h3>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Superficie</div>
                        <div className="font-semibold text-sm">{proyecto.metros}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Duración</div>
                        <div className="font-semibold text-sm">{proyecto.duracion}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Presupuesto</div>
                        <div className="font-semibold text-sm">{proyecto.presupuesto}</div>
                      </div>
                    </div>

                    <button className="w-full py-3 border-2 border-emerald-500 text-emerald-600 rounded-xl font-semibold hover:bg-emerald-500 hover:text-white transition-colors duration-300">
                      Ver detalles
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DIFERENCIADOR - PORTAL CLIENTE */}
        <section id="section-portal" className="py-32 px-6 bg-gradient-to-br from-gray-900 via-emerald-900 to-gray-900 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 50px, rgba(255,255,255,.05) 50px, rgba(255,255,255,.05) 100px)' }}></div>
          </div>

          <div className={`max-w-6xl mx-auto relative z-10 transition-all duration-1000 ${isVisible['section-portal'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 backdrop-blur-sm rounded-full border border-emerald-400/30 mb-6">
                <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-emerald-300 font-semibold text-sm">Próximamente</span>
              </div>

              <h2
                className="text-5xl md:text-6xl font-bold text-white mb-6"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Portal Privado<br />
                <span className="text-emerald-400">para Clientes</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Sigue tu obra en tiempo real desde cualquier dispositivo.
                La primera constructora en Mallorca con sistema de seguimiento digital completo.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {[
                {
                  icon: '📊',
                  titulo: 'Dashboard en Tiempo Real',
                  descripcion: 'Estado actual, % completado, próximos hitos'
                },
                {
                  icon: '📸',
                  titulo: 'Galería de Fotos',
                  descripcion: 'Actualizaciones diarias del progreso'
                },
                {
                  icon: '📄',
                  titulo: 'Documentos Online',
                  descripcion: 'Contratos, facturas, planos siempre accesibles'
                },
                {
                  icon: '📅',
                  titulo: 'Calendario Compartido',
                  descripcion: 'Planificación y citas con tu jefe de obra'
                },
                {
                  icon: '💬',
                  titulo: 'Chat Directo',
                  descripcion: 'Comunicación instant ánea con el equipo'
                },
                {
                  icon: '✍️',
                  titulo: 'Firma Digital',
                  descripcion: 'Aprobación de cambios y documentos online'
                }
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-emerald-400/50 hover:bg-white/10 transition-all duration-500"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    {feature.titulo}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{feature.descripcion}</p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <button className="px-10 py-5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-emerald-500/40 transition-all hover:scale-105">
                Solicitar acceso anticipado
              </button>
              <p className="text-gray-400 text-sm mt-4">
                Disponible para todos los proyectos iniciados a partir de abril 2026
              </p>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="section-contacto" className="py-32 px-6 bg-gradient-to-b from-white to-gray-50">
          <div className={`max-w-6xl mx-auto transition-all duration-1000 ${isVisible['section-contacto'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Izquierda - Info */}
              <div>
                <span className="inline-block text-emerald-600 font-semibold text-sm uppercase tracking-[0.2em] mb-4">
                  Contacto
                </span>
                <h2
                  className="text-5xl md:text-6xl font-bold mb-6"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Hablemos de<br />
                  <span className="text-emerald-600">tu proyecto</span>
                </h2>
                <p className="text-xl text-gray-600 mb-12">
                  Primera consulta gratuita. Presupuesto sin compromiso en 24-48 horas.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold mb-1">Teléfono</div>
                      <a href="tel:+34971000000" className="text-gray-600 hover:text-emerald-600 transition-colors">
                        +34 971 000 000
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold mb-1">Email</div>
                      <a href="mailto:info@playacalasantanyi.com" className="text-gray-600 hover:text-emerald-600 transition-colors">
                        info@playacalasantanyi.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold mb-1">Ubicación</div>
                      <div className="text-gray-600">
                        Cala Santanyí, Mallorca<br />
                        Islas Baleares, España
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold mb-1">Horario</div>
                      <div className="text-gray-600">
                        Lun - Vie: 8:00 - 18:00<br />
                        Sábados: 9:00 - 14:00
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-12">
                  <a
                    href="https://wa.me/34971000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white rounded-xl font-semibold hover:bg-[#20BA5A] transition-all hover:scale-105"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Escríbenos por WhatsApp
                  </a>
                </div>
              </div>

              {/* Derecha - Formulario */}
              <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-gray-700">
                        Nombre *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-gray-700">
                        Apellidos *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
                        placeholder="Tus apellidos"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-gray-700">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
                        placeholder="tu@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-gray-700">
                        Teléfono *
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
                        placeholder="+34 600 000 000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">
                      Tipo de proyecto *
                    </label>
                    <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors">
                      <option value="">Selecciona...</option>
                      <option>Reforma Integral</option>
                      <option>Cocina</option>
                      <option>Baño</option>
                      <option>Fachada</option>
                      <option>Obra Nueva</option>
                      <option>Rehabilitación</option>
                      <option>Otro</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">
                      Cuéntanos sobre tu proyecto *
                    </label>
                    <textarea
                      rows={5}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors resize-none"
                      placeholder="Describe qué necesitas, ubicación, plazos estimados..."
                    ></textarea>
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input type="checkbox" required className="mt-1 w-5 h-5 accent-emerald-500" />
                      <span className="text-sm text-gray-600">
                        Acepto la <a href="#" className="text-emerald-600 hover:underline">política de privacidad</a> y el tratamiento de mis datos.
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-5 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Enviar Solicitud
                  </button>

                  <p className="text-center text-sm text-gray-500">
                    Respuesta garantizada en menos de 24 horas
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-gray-900 text-gray-300 py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-4 gap-12 mb-12">
              <div>
                <h3
                  className="text-white font-bold text-xl mb-4"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Playa Cala Santanyí
                </h3>
                <p className="text-sm leading-relaxed mb-4">
                  Construcción y reformas en Mallorca con seguimiento digital.
                  Transparencia total en cada proyecto.
                </p>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </a>
                  <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                </div>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
                  Servicios
                </h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Reformas Integrales</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Cocinas y Baños</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Fachadas</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Obra Nueva</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Rehabilitación</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
                  Empresa
                </h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Sobre Nosotros</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Proyectos</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Portal Cliente</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Contacto</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
                  Newsletter
                </h4>
                <p className="text-sm mb-4">
                  Recibe consejos y ofertas exclusivas
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="tu@email.com"
                    className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:border-emerald-500 focus:outline-none text-sm"
                  />
                  <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors">
                    →
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
              <p>&copy; 2026 Playa Cala Santanyí. Todos los derechos reservados.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-emerald-400 transition-colors">Aviso Legal</a>
                <a href="#" className="hover:text-emerald-400 transition-colors">Privacidad</a>
                <a href="#" className="hover:text-emerald-400 transition-colors">Cookies</a>
              </div>
            </div>
          </div>
        </footer>
      </main>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;900&family=Inter:wght@400;500;600;700&display=swap');
        
        * {
          font-family: 'Inter', sans-serif;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }

        html {
          scroll-behavior: smooth;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }

        ::-webkit-scrollbar-thumb {
          background: #10B981;
          border-radius: 5px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #059669;
        }
      `}</style>
    </>
  );
}