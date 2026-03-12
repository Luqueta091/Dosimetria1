import React from 'react';
import { motion } from 'motion/react';
import {
  Phone,
  MessageCircle,
  CheckCircle2,
  Activity,
  ShieldCheck,
  Clock,
  MapPin,
  Mail,
  Stethoscope,
  HeartPulse,
  CalendarCheck
} from 'lucide-react';

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
}

const FadeIn: React.FC<FadeInProps> = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const handleWhatsApp = () => {
    // In a real app, this would link to a WhatsApp API URL
    alert("Redirecionando para o WhatsApp...");
  };

  const handlePhone = () => {
    // In a real app, this would be a tel: link
    alert("Iniciando chamada telefônica...");
  };

  return (
    <div className="min-h-screen bg-bg-white text-text-main font-sans selection:bg-medical-blue selection:text-white">
      
      {/* A. TOP URGENCY BAR */}
      <div className="bg-medical-blue text-white py-2 px-4 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-sm sm:text-base">
          <span className="font-medium text-center sm:text-left mb-2 sm:mb-0">
            Agendamento rápido para Mamografia e Densitometria
          </span>
          <button 
            onClick={handleWhatsApp}
            className="flex items-center gap-2 bg-success-green hover:bg-green-600 transition-colors text-white px-4 py-1.5 rounded-full font-bold text-sm"
          >
            <MessageCircle size={16} />
            Agendar Agora
          </button>
        </div>
      </div>

      {/* B. HERO SECTION */}
      <section className="relative bg-section-bg overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <FadeIn>
              <div className="max-w-2xl">
                <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold leading-tight text-text-main mb-6">
                  Mamografia e Densitometria Óssea com Diagnóstico Preciso
                </h1>
                
                <p className="text-lg sm:text-[18px] text-text-muted mb-8 leading-relaxed">
                  Detecte alterações precocemente e cuide da sua saúde com segurança.
                  Exames realizados com tecnologia moderna e profissionais especializados.
                </p>

                <div className="space-y-4 mb-10">
                  {[
                    "Equipamentos modernos",
                    "Resultados confiáveis",
                    "Atendimento humanizado"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="text-success-green" size={24} />
                      <span className="text-lg font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <button 
                    onClick={handleWhatsApp}
                    className="bg-cta-orange hover:bg-orange-600 transition-colors text-white text-[20px] font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl flex-1 text-center"
                  >
                    Agendar Mamografia
                  </button>
                  <button 
                    onClick={handleWhatsApp}
                    className="bg-white border-2 border-medical-blue text-medical-blue hover:bg-blue-50 transition-colors text-[20px] font-bold py-4 px-8 rounded-xl flex-1 text-center"
                  >
                    Agendar Densitometria
                  </button>
                </div>

                <div className="inline-flex items-center gap-2 bg-green-50 text-success-green px-4 py-2 rounded-full border border-green-200">
                  <MessageCircle size={20} />
                  <span className="font-bold text-sm">Agende rapidamente pelo WhatsApp</span>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="relative h-[400px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Sala moderna de exames" 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* C. EDUCATION SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl sm:text-[36px] font-bold text-center mb-16">
              Por que esses exames são importantes?
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <FadeIn delay={0.1}>
              <div className="bg-section-bg p-8 rounded-2xl border border-blue-100">
                <div className="w-14 h-14 bg-medical-blue/10 rounded-xl flex items-center justify-center mb-6">
                  <HeartPulse className="text-medical-blue" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Mamografia</h3>
                <p className="text-[18px] text-text-muted leading-relaxed">
                  A mamografia é o exame mais eficaz para detectar o câncer de mama em estágios iniciais.
                  Quando diagnosticado cedo, o tratamento tem maiores chances de sucesso.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-section-bg p-8 rounded-2xl border border-blue-100">
                <div className="w-14 h-14 bg-medical-blue/10 rounded-xl flex items-center justify-center mb-6">
                  <Activity className="text-medical-blue" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Densitometria Óssea</h3>
                <p className="text-[18px] text-text-muted leading-relaxed">
                  A densitometria óssea avalia a densidade dos ossos e ajuda a identificar osteoporose.
                  Detectar a perda óssea cedo ajuda a prevenir fraturas.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* D. SERVICE CARDS */}
      <section className="py-20 bg-section-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            <FadeIn delay={0.1}>
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 flex flex-col h-full">
                <div className="h-64 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Mamografia" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-[32px] font-bold mb-4">Mamografia</h3>
                  <p className="text-[18px] text-text-muted mb-6 flex-grow">
                    Exame indicado para detectar alterações no tecido mamário e auxiliar no diagnóstico precoce.
                  </p>
                  <div className="bg-blue-50 text-medical-blue px-4 py-3 rounded-lg font-medium mb-8">
                    <strong>Recomendado:</strong> Mulheres acima de 40 anos.
                  </div>
                  <button 
                    onClick={handleWhatsApp}
                    className="w-full bg-cta-orange hover:bg-orange-600 transition-colors text-white text-[20px] font-bold py-4 rounded-xl"
                  >
                    Agendar Mamografia
                  </button>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 flex flex-col h-full">
                <div className="h-64 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Densitometria Óssea" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-[32px] font-bold mb-4">Densitometria Óssea</h3>
                  <p className="text-[18px] text-text-muted mb-6 flex-grow">
                    Exame que mede a densidade mineral dos ossos e auxilia no diagnóstico da osteoporose.
                  </p>
                  <div className="bg-blue-50 text-medical-blue px-4 py-3 rounded-lg font-medium mb-8">
                    <strong>Recomendado:</strong> Homens e mulheres acima de 50 anos.
                  </div>
                  <button 
                    onClick={handleWhatsApp}
                    className="w-full bg-cta-orange hover:bg-orange-600 transition-colors text-white text-[20px] font-bold py-4 rounded-xl"
                  >
                    Agendar Densitometria
                  </button>
                </div>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* E. SOCIAL PROOF */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl sm:text-[36px] font-bold text-center mb-16">
              Pacientes atendidos com cuidado e precisão
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Paciente 1",
                text: "Atendimento excelente e exame realizado com muita atenção."
              },
              {
                name: "Paciente 2",
                text: "Equipe muito profissional e agendamento rápido."
              },
              {
                name: "Paciente 3",
                text: "Clínica moderna e atendimento muito cuidadoso."
              }
            ].map((testimonial, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-section-bg p-8 rounded-2xl h-full flex flex-col">
                  <div className="flex text-cta-orange mb-4">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-[18px] italic text-text-main mb-6 flex-grow">
                    "{testimonial.text}"
                  </p>
                  <p className="font-bold text-text-muted">{testimonial.name}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* F. TRUST SECTION */}
      <section className="py-20 bg-medical-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl sm:text-[36px] font-bold text-center mb-16">
              Por que escolher nossa clínica
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Activity size={40} />,
                title: "Tecnologia moderna",
                desc: "Equipamentos atualizados."
              },
              {
                icon: <Stethoscope size={40} />,
                title: "Equipe especializada",
                desc: "Profissionais experientes."
              },
              {
                icon: <ShieldCheck size={40} />,
                title: "Ambiente confortável",
                desc: "Estrutura preparada para seu atendimento."
              },
              {
                icon: <Clock size={40} />,
                title: "Agendamento rápido",
                desc: "Atendimento por telefone ou WhatsApp."
              }
            ].map((feature, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-blue-100 text-[18px]">{feature.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* G. SCHEDULING PROCESS */}
      <section className="py-20 bg-section-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl sm:text-[36px] font-bold text-center mb-16">
              Agendar seu exame é simples
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-blue-200 z-0"></div>

            {[
              {
                step: "1",
                icon: <MessageCircle size={32} />,
                text: "Entre em contato pelo WhatsApp ou telefone."
              },
              {
                step: "2",
                icon: <CalendarCheck size={32} />,
                text: "Escolha o melhor horário disponível."
              },
              {
                step: "3",
                icon: <CheckCircle2 size={32} />,
                text: "Realize seu exame com tranquilidade."
              }
            ].map((process, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-24 h-24 bg-white rounded-full shadow-lg border-4 border-section-bg flex items-center justify-center text-medical-blue mb-6 relative">
                    {process.icon}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-cta-orange text-white rounded-full flex items-center justify-center font-bold">
                      {process.step}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Passo {process.step}</h3>
                  <p className="text-[18px] text-text-muted">{process.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* H. FINAL CONVERSION SECTION */}
      <section className="py-24 bg-medical-blue text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-4xl sm:text-[48px] font-bold mb-6">
              Cuide da sua saúde hoje
            </h2>
            <p className="text-xl sm:text-[24px] text-blue-100 mb-12">
              Agende seu exame de forma rápida e segura.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-8">
              <button 
                onClick={handleWhatsApp}
                className="bg-cta-orange hover:bg-orange-600 transition-colors text-white text-[20px] font-bold py-4 px-8 rounded-xl shadow-lg"
              >
                Agendar Mamografia
              </button>
              <button 
                onClick={handleWhatsApp}
                className="bg-white text-medical-blue hover:bg-blue-50 transition-colors text-[20px] font-bold py-4 px-8 rounded-xl shadow-lg"
              >
                Agendar Densitometria
              </button>
            </div>

            <button 
              onClick={handlePhone}
              className="inline-flex items-center gap-3 text-white hover:text-blue-200 transition-colors text-lg font-medium"
            >
              <Phone size={24} />
              Falar com a Clínica
            </button>
          </FadeIn>
        </div>
      </section>

      {/* I. LOCATION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <h2 className="text-3xl sm:text-[36px] font-bold mb-8">Nossa Localização</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="text-medical-blue mt-1 shrink-0" size={28} />
                    <div>
                      <h4 className="font-bold text-xl mb-1">Endereço</h4>
                      <p className="text-[18px] text-text-muted">
                        Av. Principal, 1000 - Centro<br />
                        Bairro Médico, Cidade - UF
                      </p>
                      <p className="text-sm text-success-green font-medium mt-2">
                        ✓ Estacionamento gratuito no local
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="text-medical-blue mt-1 shrink-0" size={28} />
                    <div>
                      <h4 className="font-bold text-xl mb-1">Horário de Funcionamento</h4>
                      <p className="text-[18px] text-text-muted">
                        Segunda a Sexta: 07:00 às 19:00<br />
                        Sábados: 07:00 às 13:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="h-[400px] bg-gray-200 rounded-2xl overflow-hidden shadow-lg relative">
                {/* Placeholder for Google Maps Embed */}
                <div className="absolute inset-0 flex items-center justify-center bg-section-bg text-text-muted flex-col gap-4">
                  <MapPin size={48} className="text-medical-blue opacity-50" />
                  <span className="font-medium text-lg">Mapa de Localização</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* J. FOOTER */}
      <footer className="bg-text-main text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-xl mb-4">Clínica de Diagnóstico</h3>
              <p className="text-gray-400 text-sm">
                Clínica especializada em diagnóstico por imagem.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Contato</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone size={16} /> (00) 0000-0000
                </li>
                <li className="flex items-center gap-2">
                  <MessageCircle size={16} /> (00) 90000-0000
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={16} /> contato@clinica.com.br
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Endereço</h4>
              <p className="text-gray-400 flex items-start gap-2">
                <MapPin size={16} className="mt-1 shrink-0" />
                Av. Principal, 1000 - Centro<br />
                Cidade - UF
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Clínica de Diagnóstico. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
