import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Index: React.FC = () => {
const [currentSlide, setCurrentSlide] = useState(0);
const [currentPage, setCurrentPage] = useState('home');
const [selectedEvent, setSelectedEvent] = useState<any>(null);
const [selectedTickets, setSelectedTickets] = useState<{[key: string]: number}>({});
const [formData, setFormData] = useState({
name: '',
email: '',
cpf: '',
password: '',
confirmPassword: ''
});
const [formErrors, setFormErrors] = useState<{[key: string]: string}>({});
const [isLoading, setIsLoading] = useState(false);
const [showSuccessMessage, setShowSuccessMessage] = useState(false);
const [loginData, setLoginData] = useState({ email: '', password: '' });
const [checkoutData, setCheckoutData] = useState({
name: '',
cpf: '',
email: '',
phone: '',
coupon: '',
paymentMethod: 'credit',
cardNumber: '',
cardName: '',
cardExpiry: '',
cardCvv: ''
});
const [managerLoginData, setManagerLoginData] = useState({ email: '', password: '' });
const [managerStats, setManagerStats] = useState({
totalSales: 125480,
totalTickets: 1847,
totalEvents: 23,
activeEvents: 8,
monthlyGrowth: 15.8,
salesData: {
totalRevenue: 2847650,
confirmedSales: 2654780,
pendingSales: 192870,
refundedSales: 45200,
dailyGrowth: 8.3,
weeklyGrowth: 12.7,
monthlyGrowth: 15.8
},
recentSales: [
{ id: 1, event: 'Concerto Sinfônico Premium', tickets: 85, value: 15300, date: '2025-11-20', status: 'Confirmado' },
{ id: 2, event: 'Summit de Inovação', tickets: 42, value: 14700, date: '2025-11-19', status: 'Pendente' },
{ id: 3, event: 'Exposição de Arte', tickets: 67, value: 8040, date: '2025-11-19', status: 'Confirmado' },
{ id: 4, event: 'Jantar Gastronômico', tickets: 28, value: 12600, date: '2025-11-18', status: 'Confirmado' },
{ id: 5, event: 'Teatro Musical', tickets: 156, value: 43680, date: '2025-11-18', status: 'Confirmado' }
],
topEvents: [
{ name: 'Concerto Sinfônico Premium', sold: 425, total: 850, revenue: 76500 },
{ name: 'Summit de Inovação', sold: 1247, total: 2000, revenue: 436450 },
{ name: 'Teatro Musical Exclusivo', sold: 892, total: 1200, revenue: 249760 },
{ name: 'Exposição de Arte', sold: 287, total: 500, revenue: 34440 }
],
participants: [
{ id: 1, name: 'Carlos Silva', email: 'carlos@email.com', event: 'Concerto Sinfônico Premium', bracelet: 'BR001234', status: 'Confirmado', checkedIn: true, purchaseDate: '2025-11-15', ticketType: 'VIP' },
{ id: 2, name: 'Ana Costa', email: 'ana@email.com', event: 'Summit de Inovação', bracelet: 'BR001235', status: 'Confirmado', checkedIn: false, purchaseDate: '2025-11-16', ticketType: 'Premium' },
{ id: 3, name: 'Pedro Santos', email: 'pedro@email.com', event: 'Exposição de Arte', bracelet: 'BR001236', status: 'Pendente', checkedIn: false, purchaseDate: '2025-11-17', ticketType: 'Standard' },
{ id: 4, name: 'Maria Oliveira', email: 'maria@email.com', event: 'Jantar Gastronômico', bracelet: 'BR001237', status: 'Confirmado', checkedIn: true, purchaseDate: '2025-11-18', ticketType: 'VIP' },
{ id: 5, name: 'João Ferreira', email: 'joao@email.com', event: 'Teatro Musical', bracelet: 'BR001238', status: 'Confirmado', checkedIn: false, purchaseDate: '2025-11-19', ticketType: 'Premium' },
{ id: 6, name: 'Lucia Mendes', email: 'lucia@email.com', event: 'Concerto Sinfônico Premium', bracelet: 'BR001239', status: 'Confirmado', checkedIn: true, purchaseDate: '2025-11-14', ticketType: 'Standard' },
{ id: 7, name: 'Roberto Lima', email: 'roberto@email.com', event: 'Summit de Inovação', bracelet: 'BR001240', status: 'Cancelado', checkedIn: false, purchaseDate: '2025-11-13', ticketType: 'Premium' },
{ id: 8, name: 'Fernanda Rocha', email: 'fernanda@email.com', event: 'Exposição de Arte', bracelet: 'BR001241', status: 'Confirmado', checkedIn: false, purchaseDate: '2025-11-20', ticketType: 'VIP' },
{ id: 9, name: 'Gabriel Torres', email: 'gabriel@email.com', event: 'Jantar Gastronômico', bracelet: 'BR001242', status: 'Confirmado', checkedIn: true, purchaseDate: '2025-11-12', ticketType: 'Standard' },
{ id: 10, name: 'Patricia Alves', email: 'patricia@email.com', event: 'Teatro Musical', bracelet: 'BR001243', status: 'Pendente', checkedIn: false, purchaseDate: '2025-11-21', ticketType: 'VIP' }
]
});
const [eventFormStep, setEventFormStep] = useState(1);
const [eventFormData, setEventFormData] = useState({
// Etapa 1 - Informações Básicas
name: '',
category: '',
city: '',
venue: '',
address: '',
date: '',
startTime: '',
endTime: '',
capacity: '',
ageRating: '',
// Etapa 2 - Descrição e Detalhes
description: '',
highlights: ['', '', ''],
organizerName: '',
organizerContact: '',
// Etapa 3 - Categorias de Ingressos
ticketCategories: [
{ id: 1, name: '', price: '', quantity: '', description: '' }
],
// Etapa 4 - Lotes de Venda
salesBatches: [
{ id: 1, name: 'Primeiro Lote', discount: 0, startDate: '', endDate: '', active: true }
],
// Status
status: 'RASCUNHO'
});
const [eventFormErrors, setEventFormErrors] = useState<{[key: string]: string}>({});
const eventSlides = [
{
id: 1,
image: 'https://readdy.ai/api/search-image?query=luxury%20black%20and%20gold%20event%20venue%20with%20elegant%20lighting%20and%20premium%20atmosphere%2C%20sophisticated%20interior%20design%20with%20golden%20accents%20and%20dramatic%20shadows&width=1200&height=400&seq=banner1&orientation=landscape',
title: 'Concerto Sinfônico Premium',
description: 'Uma noite inesquecível com a Orquestra Sinfônica Nacional apresentando as mais belas composições clássicas em um ambiente premium e sofisticado.',
date: '15 Dezembro 2025',
time: '20:00 - 23:00',
location: 'Teatro Municipal',
address: 'Praça Ramos de Azevedo, s/n - República, São Paulo - SP, 01037-010',
price: 'R$ 180',
category: 'Música',
organizer: 'Orquestra Sinfônica Nacional',
capacity: 850,
ageRating: 'Livre',
duration: '3 horas',
highlights: ['Regência de Maestro Internacional', 'Programa Especial de Natal', 'Dress Code: Traje Social'],
ticketTypes: [
{ id: 1, name: 'Plateia Premium', price: 280, available: 120, description: 'Melhor localização na plateia com vista privilegiada' },
{ id: 2, name: 'Plateia Nobre', price: 180, available: 250, description: 'Assentos confortáveis na plateia principal' },
{ id: 3, name: 'Balcão Nobre', price: 120, available: 180, description: 'Vista panorâmica do balcão nobre' },
{ id: 4, name: 'Frisas', price: 450, available: 24, description: 'Camarotes privativos para até 6 pessoas' }
]
},
{
id: 2,
image: 'https://readdy.ai/api/search-image?query=premium%20concert%20hall%20with%20golden%20stage%20lighting%20and%20black%20elegant%20seating%2C%20luxury%20entertainment%20venue%20with%20sophisticated%20ambiance%20and%20dramatic%20illumination&width=1200&height=400&seq=banner2&orientation=landscape',
title: 'Summit de Inovação',
description: 'Conecte-se com líderes do mercado e descubra as principais tendências tecnológicas que transformarão o futuro dos negócios.',
date: '22 Dezembro 2025',
time: '08:00 - 18:00',
location: 'Centro de Convenções',
address: 'Rua Prof. Milton Rodrigues, 1 - Chácara Santo Antônio, São Paulo - SP, 04026-000',
price: 'R$ 350',
category: 'Negócios',
organizer: 'Tech Innovation Brasil',
capacity: 2000,
ageRating: '18 anos',
duration: '10 horas',
highlights: ['Palestrantes Internacionais', 'Networking Premium', 'Coffee Break Gourmet'],
ticketTypes: [
{ id: 1, name: 'VIP Experience', price: 650, available: 50, description: 'Acesso total + almoço exclusivo + meet & greet' },
{ id: 2, name: 'Premium', price: 450, available: 200, description: 'Assentos preferenciais + material exclusivo' },
{ id: 3, name: 'Standard', price: 280, available: 800, description: 'Acesso completo ao evento' },
{ id: 4, name: 'Estudante', price: 150, available: 300, description: 'Desconto especial para estudantes (com comprovação)' }
]
},
{
id: 3,
image: 'https://readdy.ai/api/search-image?query=elegant%20corporate%20event%20space%20with%20black%20and%20gold%20decor%2C%20luxury%20conference%20room%20with%20premium%20furniture%20and%20sophisticated%20lighting%20design&width=1200&height=400&seq=banner3&orientation=landscape',
title: 'Exposição de Arte Contemporânea',
description: 'Obras exclusivas de artistas renomados em ambiente premium, apresentando as mais inovadoras expressões da arte contemporânea mundial.',
date: '28 Dezembro 2025',
time: '10:00 - 22:00',
location: 'Galeria Premium',
address: 'Alameda Lorena, 2163 - Jardim Paulista, São Paulo - SP, 01424-006',
price: 'R$ 120',
category: 'Arte',
organizer: 'Galeria Premium Arte',
capacity: 500,
ageRating: 'Livre',
duration: '12 horas',
highlights: ['Curadoria Internacional', 'Obras Inéditas', 'Visita Guiada Inclusa'],
ticketTypes: [
{ id: 1, name: 'VIP Colecionador', price: 250, available: 30, description: 'Acesso exclusivo + catálogo assinado + coquetel' },
{ id: 2, name: 'Premium', price: 150, available: 100, description: 'Acesso prioritário + audioguia premium' },
{ id: 3, name: 'Standard', price: 80, available: 300, description: 'Acesso completo à exposição' },
{ id: 4, name: 'Estudante/Idoso', price: 40, available: 150, description: 'Meia-entrada com comprovação' }
]
},
{
id: 4,
image: 'https://readdy.ai/api/search-image?query=luxury%20art%20gallery%20exhibition%20with%20black%20walls%20and%20golden%20accent%20lighting%2C%20premium%20cultural%20event%20space%20with%20sophisticated%20ambiance%20and%20elegant%20displays&width=1200&height=400&seq=banner4&orientation=landscape',
title: 'Jantar Gastronômico Exclusivo',
description: 'Menu degustação com chef estrelado Michelin em uma experiência gastronômica única e sofisticada.',
date: '31 Dezembro 2025',
time: '19:30 - 01:00',
location: 'Restaurante Michelin',
address: 'Rua Joaquim Antunes, 210 - Pinheiros, São Paulo - SP, 05415-010',
price: 'R$ 450',
category: 'Gastronomia',
organizer: 'Chef Alexandre Dubois',
capacity: 80,
ageRating: '18 anos',
duration: '5h30min',
highlights: ['Chef Michelin Star', 'Menu Exclusivo', 'Harmonização Premium'],
ticketTypes: [
{ id: 1, name: 'Chef\'s Table', price: 850, available: 8, description: 'Mesa do chef + explicação dos pratos + bebidas premium' },
{ id: 2, name: 'Premium com Harmonização', price: 650, available: 30, description: 'Menu completo + vinhos selecionados' },
{ id: 3, name: 'Standard', price: 450, available: 42, description: 'Menu degustação completo' }
]
},
{
id: 5,
image: 'https://readdy.ai/api/search-image?query=luxury%20theater%20stage%20with%20black%20velvet%20curtains%20and%20golden%20spotlights%2C%20premium%20performing%20arts%20venue%20with%20sophisticated%20ambiance%20and%20dramatic%20lighting%20effects&width=750&height=450&seq=banner5&orientation=landscape',
title: 'Teatro Musical Exclusivo',
description: 'Performance única com artistas internacionais renomados em um espetáculo teatral emocionante e sofisticado.',
date: '05 Janeiro 2026',
time: '20:00 - 22:30',
location: 'Teatro Real',
address: 'Av. São João, 473 - República, São Paulo - SP, 01035-000',
price: 'R$ 280',
category: 'Teatro',
organizer: 'Companhia Teatro Real',
capacity: 1200,
ageRating: '12 anos',
duration: '2h30min',
highlights: ['Elenco Internacional', 'Cenografia Premiada', 'Trilha Sonora Original'],
ticketTypes: [
{ id: 1, name: 'Plateia Premium', price: 420, available: 150, description: 'Primeiras fileiras com vista privilegiada' },
{ id: 2, name: 'Plateia Superior', price: 280, available: 400, description: 'Excelente localização na plateia' },
{ id: 3, name: 'Balcão Nobre', price: 180, available: 300, description: 'Vista panorâmica do balcão' },
{ id: 4, name: 'Camarotes', price: 650, available: 50, description: 'Espaços privativos para até 4 pessoas' }
]
},
{
id: 6,
image: 'https://readdy.ai/api/search-image?query=elegant%20wine%20tasting%20room%20with%20black%20and%20gold%20luxury%20decor%2C%20premium%20vineyard%20event%20space%20with%20sophisticated%20atmosphere%20and%20golden%20accent%20lighting&width=750&height=450&seq=banner6&orientation=landscape',
title: 'Degustação de Vinhos Premium',
description: 'Seleção exclusiva de vinhos raros com sommelier especializado em uma experiência enológica única.',
date: '12 Janeiro 2026',
time: '19:00 - 23:00',
location: 'Cave Premium',
address: 'Rua dos Pinheiros, 1117 - Pinheiros, São Paulo - SP, 05422-012',
price: 'R$ 320',
category: 'Vinhos',
organizer: 'Adega Premium',
capacity: 60,
ageRating: '18 anos',
duration: '4 horas',
highlights: ['Vinhos Raros', 'Sommelier Expert', 'Harmonização Gourmet'],
ticketTypes: [
{ id: 1, name: 'Sommelier Experience', price: 580, available: 15, description: 'Degustação premium + masterclass + vinhos exclusivos' },
{ id: 2, name: 'Premium Tasting', price: 420, available: 25, description: 'Degustação completa + harmonização' },
{ id: 3, name: 'Classic Tasting', price: 320, available: 20, description: 'Degustação de vinhos selecionados' }
]
},
{
id: 7,
image: 'https://readdy.ai/api/search-image?query=luxury%20fashion%20show%20runway%20with%20black%20stage%20and%20golden%20lighting%20effects%2C%20premium%20fashion%20event%20venue%20with%20sophisticated%20ambiance%20and%20dramatic%20spotlights&width=750&height=450&seq=banner7&orientation=landscape',
title: 'Fashion Week Exclusivo',
description: 'Desfile de moda com designers internacionais e celebridades em um evento fashion premium e sofisticado.',
date: '18 Janeiro 2026',
time: '20:00 - 24:00',
location: 'Passarela Premium',
address: 'Av. Paulista, 2073 - Bela Vista, São Paulo - SP, 01311-300',
price: 'R$ 500',
category: 'Moda',
organizer: 'Fashion Week São Paulo',
capacity: 400,
ageRating: '16 anos',
duration: '4 horas',
highlights: ['Designers Internacionais', 'Celebridades Presentes', 'After Party Exclusivo'],
ticketTypes: [
{ id: 1, name: 'Front Row VIP', price: 1200, available: 20, description: 'Primeira fila + meet & greet + after party VIP' },
{ id: 2, name: 'Premium Row', price: 800, available: 60, description: 'Localização premium + coquetel de abertura' },
{ id: 3, name: 'Standard', price: 500, available: 200, description: 'Acesso ao desfile completo' },
{ id: 4, name: 'Standing', price: 300, available: 120, description: 'Área em pé com vista do desfile' }
]
},
{
id: 8,
image: 'https://readdy.ai/api/search-image?query=luxury%20jazz%20club%20with%20black%20and%20gold%20interior%20design%2C%20premium%20music%20venue%20with%20sophisticated%20ambiance%20and%20golden%20accent%20lighting&width=750&height=450&seq=banner8&orientation=landscape',
title: 'Noite de Jazz Premium',
description: 'Apresentação exclusiva com músicos internacionais de jazz em ambiente intimista e sofisticado.',
date: '25 Janeiro 2026',
time: '21:00 - 02:00',
location: 'Jazz Club Elite',
address: 'Rua Augusta, 2690 - Jardim Paulista, São Paulo - SP, 01412-100',
price: 'R$ 220',
category: 'Jazz',
organizer: 'Jazz Club Elite',
capacity: 120,
ageRating: '18 anos',
duration: '5 horas',
highlights: ['Artistas Internacionais', 'Ambiente Intimista', 'Bar Premium Incluso'],
ticketTypes: [
{ id: 1, name: 'VIP Table', price: 450, available: 20, description: 'Mesa reservada + consumação inclusa + meet & greet' },
{ id: 2, name: 'Premium Seating', price: 320, available: 40, description: 'Assentos preferenciais + 1 drink incluso' },
{ id: 3, name: 'Standard', price: 220, available: 60, description: 'Acesso completo ao show' }
]
},
{
id: 9,
image: 'https://readdy.ai/api/search-image?query=elegant%20tech%20conference%20room%20with%20black%20and%20gold%20modern%20design%2C%20premium%20technology%20event%20space%20with%20sophisticated%20lighting%20and%20futuristic%20atmosphere&width=750&height=450&seq=banner9&orientation=landscape',
title: 'Tech Summit 2026',
description: 'Conferência de tecnologia com os maiores inovadores do setor apresentando as tendências futuras.',
date: '02 Fevereiro 2026',
time: '09:00 - 18:00',
location: 'Centro Tech',
address: 'Av. das Nações Unidas, 12901 - Brooklin, São Paulo - SP, 04578-000',
price: 'R$ 400',
category: 'Tecnologia',
organizer: 'Tech Summit Brasil',
capacity: 1500,
ageRating: '16 anos',
duration: '9 horas',
highlights: ['CEOs de Big Techs', 'Lançamentos Exclusivos', 'Networking Premium'],
ticketTypes: [
{ id: 1, name: 'Founder Pass', price: 1200, available: 50, description: 'Acesso total + almoço executivo + networking VIP' },
{ id: 2, name: 'Developer Pass', price: 650, available: 300, description: 'Workshops técnicos + certificado + kit exclusivo' },
{ id: 3, name: 'Standard Pass', price: 400, available: 800, description: 'Palestras principais + coffee breaks' },
{ id: 4, name: 'Student Pass', price: 200, available: 350, description: 'Desconto estudantil (com comprovação)' }
]
},
{
id: 10,
image: 'https://readdy.ai/api/search-image?query=luxury%20spa%20wellness%20center%20with%20black%20and%20gold%20decor%2C%20premium%20health%20event%20space%20with%20sophisticated%20ambiance%20and%20golden%20accent%20lighting&width=750&height=450&seq=banner10&orientation=landscape',
title: 'Retiro Wellness Premium',
description: 'Experiência completa de bem-estar com terapias exclusivas e práticas holísticas em ambiente luxuoso.',
date: '09 Fevereiro 2026',
time: '08:00 - 20:00',
location: 'Spa Luxury',
address: 'Estrada da Barra da Tijuca, 1636 - Barra da Tijuca, Rio de Janeiro - RJ, 22641-005',
price: 'R$ 350',
category: 'Wellness',
organizer: 'Wellness Premium Resort',
capacity: 80,
ageRating: 'Livre',
duration: '12 horas',
highlights: ['Terapeutas Especializados', 'Alimentação Orgânica', 'Práticas Holísticas'],
ticketTypes: [
{ id: 1, name: 'Full Spa Experience', price: 650, available: 20, description: 'Todas as terapias + massagens + refeições premium' },
{ id: 2, name: 'Wellness Day', price: 450, available: 30, description: 'Programa completo + almoço saudável' },
{ id: 3, name: 'Essential Package', price: 350, available: 30, description: 'Práticas essenciais + lanche natural' }
]
},
{
id: 11,
image: 'https://readdy.ai/api/search-image?query=elegant%20book%20launch%20event%20with%20black%20and%20gold%20literary%20atmosphere%2C%20premium%20cultural%20venue%20with%20sophisticated%20lighting%20and%20intellectual%20ambiance&width=750&height=450&seq=banner11&orientation=landscape',
title: 'Lançamento Literário Exclusivo',
description: 'Encontro com autores bestsellers em ambiente premium para discussões literárias e lançamentos exclusivos.',
date: '16 Fevereiro 2026',
time: '19:00 - 22:00',
location: 'Biblioteca Premium',
address: 'Rua Marquês de São Vicente, 225 - Gávea, Rio de Janeiro - RJ, 22451-900',
price: 'R$ 150',
category: 'Literatura',
organizer: 'Editora Premium',
capacity: 200,
ageRating: 'Livre',
duration: '3 horas',
highlights: ['Autores Bestsellers', 'Sessão de Autógrafos', 'Coquetel Literário'],
ticketTypes: [
{ id: 1, name: 'Meet & Greet', price: 280, available: 30, description: 'Encontro exclusivo + livro autografado + coquetel VIP' },
{ id: 2, name: 'Premium Access', price: 200, available: 70, description: 'Assentos preferenciais + livro incluso' },
{ id: 3, name: 'Standard', price: 150, available: 100, description: 'Acesso completo ao evento' }
]
},
{
id: 12,
image: 'https://readdy.ai/api/search-image?query=luxury%20car%20show%20exhibition%20with%20black%20and%20gold%20automotive%20display%2C%20premium%20vehicle%20event%20space%20with%20sophisticated%20lighting%20and%20elegant%20atmosphere&width=750&height=450&seq=banner12&orientation=landscape',
title: 'Expo Carros Clássicos',
description: 'Exposição de veículos raros e colecionáveis premium com demonstrações exclusivas e encontro de colecionadores.',
date: '23 Fevereiro 2026',
time: '10:00 - 19:00',
location: 'Pavilhão Auto',
address: 'Rod. dos Imigrantes, 1,5 km - Vila Água Funda, São Paulo - SP, 04329-000',
price: 'R$ 180',
category: 'Automóveis',
organizer: 'Classic Cars Brasil',
capacity: 800,
ageRating: 'Livre',
duration: '9 horas',
highlights: ['Carros Únicos', 'Test Drives', 'Palestras Técnicas'],
ticketTypes: [
{ id: 1, name: 'Collector VIP', price: 350, available: 50, description: 'Acesso VIP + test drive + almoço executivo' },
{ id: 2, name: 'Enthusiast', price: 250, available: 200, description: 'Acesso premium + palestras exclusivas' },
{ id: 3, name: 'Standard', price: 180, available: 400, description: 'Visitação completa da exposição' },
{ id: 4, name: 'Família', price: 450, available: 150, description: 'Entrada para até 4 pessoas (2 adultos + 2 crianças)' }
]
},
{
id: 13,
image: 'https://readdy.ai/api/search-image?query=elegant%20film%20festival%20venue%20with%20black%20and%20gold%20cinema%20atmosphere%2C%20premium%20movie%20event%20space%20with%20sophisticated%20lighting%20and%20dramatic%20ambiance&width=750&height=450&seq=banner13&orientation=landscape',
title: 'Festival de Cinema Indie',
description: 'Mostra exclusiva de filmes independentes com cineastas renomados e sessões especiais com debate.',
date: '02 Março 2026',
time: '14:00 - 24:00',
location: 'Cinema Arte',
address: 'Rua Haddock Lobo, 595 - Cerqueira César, São Paulo - SP, 01414-001',
price: 'R$ 120',
category: 'Cinema',
organizer: 'Festival Cinema Indie',
capacity: 300,
ageRating: '14 anos',
duration: '10 horas',
highlights: ['Filmes Inéditos', 'Debates com Diretores', 'Sessões Especiais'],
ticketTypes: [
{ id: 1, name: 'Festival Pass', price: 280, available: 50, description: 'Acesso a todas as sessões + debates + coquetel' },
{ id: 2, name: 'Premium Day', price: 180, available: 100, description: '3 sessões + 1 debate + pipoca gourmet' },
{ id: 3, name: 'Single Session', price: 120, available: 150, description: '1 sessão + debate (sujeito à disponibilidade)' }
]
},
{
id: 14,
image: 'https://readdy.ai/api/search-image?query=luxury%20dance%20performance%20stage%20with%20black%20and%20gold%20elegant%20backdrop%2C%20premium%20dance%20event%20venue%20with%20sophisticated%20lighting%20and%20artistic%20atmosphere&width=750&height=450&seq=banner14&orientation=landscape',
title: 'Espetáculo de Ballet Clássico',
description: 'Apresentação única com bailarinos da companhia real em uma noite mágica de dança clássica premium.',
date: '09 Março 2026',
time: '20:00 - 22:00',
location: 'Teatro Dança',
address: 'Praça das Artes, 120 - República, São Paulo - SP, 01037-000',
price: 'R$ 250',
category: 'Dança',
organizer: 'Companhia Real de Ballet',
capacity: 600,
ageRating: 'Livre',
duration: '2 horas',
highlights: ['Bailarinos Internacionais', 'Figurinos Exclusivos', 'Orquestra ao Vivo'],
ticketTypes: [
{ id: 1, name: 'Plateia Premium', price: 380, available: 80, description: 'Primeiras fileiras com vista perfeita' },
{ id: 2, name: 'Plateia Superior', price: 250, available: 200, description: 'Excelente localização central' },
{ id: 3, name: 'Balcão Nobre', price: 180, available: 200, description: 'Vista panorâmica do balcão' },
{ id: 4, name: 'Frisas', price: 550, available: 30, description: 'Camarotes privativos para até 6 pessoas' }
]
},
{
id: 15,
image: 'https://readdy.ai/api/search-image?query=elegant%20photography%20exhibition%20with%20black%20and%20gold%20gallery%20design%2C%20premium%20art%20event%20space%20with%20sophisticated%20lighting%20and%20cultural%20ambiance&width=750&height=450&seq=banner15&orientation=landscape',
title: 'Exposição Fotográfica Premium',
description: 'Obras de fotógrafos mundialmente reconhecidos em mostra exclusiva com curadoria internacional premium.',
date: '16 Março 2026',
time: '11:00 - 21:00',
location: 'Galeria Foto',
address: 'Av. Paulista, 1578 - Bela Vista, São Paulo - SP, 01310-200',
price: 'R$ 100',
category: 'Fotografia',
organizer: 'Galeria Fotografia Arte',
capacity: 400,
ageRating: 'Livre',
duration: '10 horas',
highlights: ['Fotografias Inéditas', 'Curadoria Internacional', 'Workshop Incluso'],
ticketTypes: [
{ id: 1, name: 'Master Class', price: 250, available: 30, description: 'Workshop exclusivo + visita guiada + catálogo' },
{ id: 2, name: 'Premium Access', price: 150, available: 100, description: 'Acesso prioritário + audioguia + poster' },
{ id: 3, name: 'Standard', price: 100, available: 200, description: 'Visitação completa da exposição' },
{ id: 4, name: 'Estudante', price: 50, available: 70, description: 'Meia-entrada para estudantes' }
]
},
{
id: 16,
image: 'https://readdy.ai/api/search-image?query=luxury%20culinary%20masterclass%20kitchen%20with%20black%20and%20gold%20professional%20design%2C%20premium%20cooking%20event%20space%20with%20sophisticated%20ambiance%20and%20elegant%20equipment&width=750&height=450&seq=banner16&orientation=landscape',
title: 'Masterclass Culinária',
description: 'Aula exclusiva com chef premiado internacionalmente ensinando técnicas gourmet em cozinha profissional.',
date: '23 Março 2026',
time: '15:00 - 20:00',
location: 'Atelier Gourmet',
address: 'Rua Oscar Freire, 909 - Jardim Paulista, São Paulo - SP, 01426-001',
price: 'R$ 380',
category: 'Culinária',
organizer: 'Chef Masterclass Academy',
capacity: 24,
ageRating: '16 anos',
duration: '5 horas',
highlights: ['Chef Michelin', 'Técnicas Exclusivas', 'Ingredientes Premium'],
ticketTypes: [
{ id: 1, name: 'Chef Experience', price: 680, available: 6, description: 'Aula individual + certificado + kit de facas' },
{ id: 2, name: 'Premium Class', price: 480, available: 12, description: 'Aula em dupla + degustação + receitas exclusivas' },
{ id: 3, name: 'Standard Class', price: 380, available: 6, description: 'Aula completa + material didático' }
]
},
{
id: 17,
image: 'https://readdy.ai/api/search-image?query=elegant%20science%20exhibition%20with%20black%20and%20gold%20modern%20laboratory%20design%2C%20premium%20educational%20event%20space%20with%20sophisticated%20lighting%20and%20innovative%20atmosphere&width=750&height=450&seq=banner17&orientation=landscape',
title: 'Expo Ciência e Inovação',
description: 'Descobertas científicas revolucionárias em ambiente interativo com demonstrações exclusivas e palestras.',
date: '30 Março 2026',
time: '09:00 - 18:00',
location: 'Museu Ciência',
address: 'Av. Paulista, 2064 - Bela Vista, São Paulo - SP, 01310-928',
price: 'R$ 90',
category: 'Ciência',
organizer: 'Museu de Ciências',
capacity: 1000,
ageRating: 'Livre',
duration: '9 horas',
highlights: ['Experimentos Interativos', 'Cientistas Renomados', 'Tecnologias Inovadoras'],
ticketTypes: [
{ id: 1, name: 'Scientist VIP', price: 180, available: 100, description: 'Acesso VIP + palestras exclusivas + laboratório' },
{ id: 2, name: 'Explorer Pass', price: 130, available: 300, description: 'Todas as áreas + workshops + certificado' },
{ id: 3, name: 'Standard', price: 90, available: 400, description: 'Acesso completo às exposições' },
{ id: 4, name: 'Família', price: 250, available: 200, description: 'Entrada para até 4 pessoas' }
]
},
{
id: 18,
image: 'https://readdy.ai/api/search-image?query=luxury%20meditation%20retreat%20space%20with%20black%20and%20gold%20zen%20design%2C%20premium%20mindfulness%20event%20venue%20with%20sophisticated%20ambiance%20and%20spiritual%20atmosphere&width=750&height=450&seq=banner18&orientation=landscape',
title: 'Retiro de Meditação Exclusivo',
description: 'Experiência transformadora com mestres em mindfulness em ambiente zen luxuoso e contemplativo.',
date: '06 Abril 2026',
time: '07:00 - 19:00',
location: 'Centro Zen',
address: 'Estrada do Corcovado, 853 - Cosme Velho, Rio de Janeiro - RJ, 22241-125',
price: 'R$ 280',
category: 'Espiritualidade',
organizer: 'Centro Zen Mindfulness',
capacity: 50,
ageRating: 'Livre',
duration: '12 horas',
highlights: ['Mestres Internacionais', 'Práticas Exclusivas', 'Alimentação Orgânica'],
ticketTypes: [
{ id: 1, name: 'Immersion Experience', price: 450, available: 15, description: 'Retiro completo + sessões individuais + kit meditação' },
{ id: 2, name: 'Mindful Day', price: 350, available: 20, description: 'Programa completo + almoço zen + material' },
{ id: 3, name: 'Essential Practice', price: 280, available: 15, description: 'Práticas essenciais + lanche natural' }
]
},
{
id: 19,
image: 'https://readdy.ai/api/search-image?query=elegant%20architecture%20conference%20with%20black%20and%20gold%20modern%20design%20showcase%2C%20premium%20design%20event%20space%20with%20sophisticated%20lighting%20and%20creative%20atmosphere&width=750&height=450&seq=banner19&orientation=landscape',
title: 'Congresso de Arquitetura',
description: 'Encontro de arquitetos renomados apresentando projetos inovadores e tendências da arquitetura contemporânea.',
date: '13 Abril 2026',
time: '08:30 - 18:00',
location: 'Centro Design',
address: 'Av. Europa, 158 - Jardim Europa, São Paulo - SP, 01449-000',
price: 'R$ 300',
category: 'Arquitetura',
organizer: 'Instituto Arquitetura Brasil',
capacity: 800,
ageRating: '18 anos',
duration: '9h30min',
highlights: ['Arquitetos Prêmio Pritzker', 'Projetos Exclusivos', 'Networking Profissional'],
ticketTypes: [
{ id: 1, name: 'Architect VIP', price: 550, available: 80, description: 'Acesso total + almoço executivo + material exclusivo' },
{ id: 2, name: 'Professional Pass', price: 400, available: 200, description: 'Palestras principais + workshops + certificado' },
{ id: 3, name: 'Standard Pass', price: 300, available: 350, description: 'Acesso às palestras principais' },
{ id: 4, name: 'Student Pass', price: 150, available: 170, description: 'Desconto estudantil com comprovação' }
]
},
{
id: 20,
image: 'https://readdy.ai/api/search-image?query=luxury%20gaming%20tournament%20arena%20with%20black%20and%20gold%20esports%20design%2C%20premium%20gaming%20event%20venue%20with%20sophisticated%20lighting%20and%20competitive%20atmosphere&width=750&height=450&seq=banner20&orientation=landscape',
title: 'Torneio E-sports Premium',
description: 'Competição exclusiva com os melhores jogadores profissionais em arena premium com prêmios milionários.',
date: '20 Abril 2026',
time: '10:00 - 23:00',
location: 'Arena Gaming',
address: 'Av. das Nações Unidas, 4777 - Alto de Pinheiros, São Paulo - SP, 05477-000',
price: 'R$ 150',
category: 'E-sports',
organizer: 'Pro Gaming League',
capacity: 2500,
ageRating: '12 anos',
duration: '13 horas',
highlights: ['Pro Players Mundiais', 'Transmissão Global', 'Prêmios Milionários'],
ticketTypes: [
{ id: 1, name: 'VIP Gamer', price: 350, available: 100, description: 'Área VIP + meet & greet + kit gaming exclusivo' },
{ id: 2, name: 'Premium Seat', price: 250, available: 400, description: 'Assentos preferenciais + lanche gamer' },
{ id: 3, name: 'Standard', price: 150, available: 1500, description: 'Acesso completo ao torneio' },
{ id: 4, name: 'Arena Standing', price: 80, available: 500, description: 'Área em pé com telões' }
]
}
];
const upcomingEvents = [
{
id: 1,
image: 'https://readdy.ai/api/search-image?query=luxury%20music%20concert%20stage%20with%20golden%20lighting%20effects%20and%20black%20elegant%20backdrop%2C%20premium%20entertainment%20venue%20with%20sophisticated%20atmosphere%20and%20dramatic%20illumination&width=400&height=250&seq=event1&orientation=landscape',
title: 'Concerto Sinfônico Premium',
date: '15 Dezembro 2025',
location: 'Teatro Municipal',
price: 'R$ 180'
},
{
id: 2,
image: 'https://readdy.ai/api/search-image?query=elegant%20business%20conference%20room%20with%20black%20and%20gold%20modern%20design%2C%20luxury%20corporate%20event%20space%20with%20premium%20furniture%20and%20sophisticated%20lighting&width=400&height=250&seq=event2&orientation=landscape',
title: 'Summit de Inovação',
date: '22 Dezembro 2025',
location: 'Centro de Convenções',
price: 'R$ 350'
},
{
id: 3,
image: 'https://readdy.ai/api/search-image?query=luxury%20art%20gallery%20exhibition%20with%20black%20walls%20and%20golden%20accent%20lighting%2C%20premium%20cultural%20event%20space%20with%20sophisticated%20ambiance%20and%20elegant%20displays&width=400&height=250&seq=event3&orientation=landscape',
title: 'Exposição de Arte Contemporânea',
date: '28 Dezembro 2025',
location: 'Galeria Premium',
price: 'R$ 120'
},
{
id: 4,
image: 'https://readdy.ai/api/search-image?query=elegant%20fine%20dining%20restaurant%20with%20black%20and%20gold%20interior%20design%2C%20luxury%20culinary%20event%20space%20with%20premium%20atmosphere%20and%20sophisticated%20table%20settings&width=400&height=250&seq=event4&orientation=landscape',
title: 'Jantar Gastronômico Exclusivo',
date: '31 Dezembro 2025',
location: 'Restaurante Michelin',
price: 'R$ 450'
}
];
const categories = [
{ id: 1, name: 'Música', icon: 'fas fa-music', count: 24 },
{ id: 2, name: 'Negócios', icon: 'fas fa-briefcase', count: 18 },
{ id: 3, name: 'Arte', icon: 'fas fa-palette', count: 15 },
{ id: 4, name: 'Gastronomia', icon: 'fas fa-utensils', count: 12 },
{ id: 5, name: 'Tecnologia', icon: 'fas fa-laptop', count: 21 },
{ id: 6, name: 'Esportes', icon: 'fas fa-trophy', count: 9 }
];
useEffect(() => {
const interval = setInterval(() => {
setCurrentSlide((prev) => (prev + 1) % eventSlides.length);
}, 6000);
return () => clearInterval(interval);
}, [eventSlides.length]);
const handleEventClick = (event: any) => {
setSelectedEvent(event);
setCurrentPage('eventDetails');
};
const handleTicketChange = (ticketId: string, quantity: number) => {
setSelectedTickets(prev => ({
...prev,
[ticketId]: Math.max(0, quantity)
}));
};
const getTotalPrice = () => {
if (!selectedEvent) return 0;
return Object.entries(selectedTickets).reduce((total, [ticketId, quantity]) => {
const ticket = selectedEvent.ticketTypes.find((t: any) => t.id.toString() === ticketId);
return total + (ticket ? ticket.price * quantity : 0);
}, 0);
};
const getTotalTickets = () => {
return Object.values(selectedTickets).reduce((total, quantity) => total + quantity, 0);
};
const validateCPF = (cpf: string) => {
const cleanCPF = cpf.replace(/\D/g, '');
if (cleanCPF.length !== 11) return false;
// Verifica se todos os dígitos são iguais
if (/^(\d)\1{10}$/.test(cleanCPF)) return false;
let sum = 0;
for (let i = 0; i < 9; i++) {
sum += parseInt(cleanCPF.charAt(i)) * (10 - i);
}
let checkDigit = 11 - (sum % 11);
if (checkDigit === 10 || checkDigit === 11) checkDigit = 0;
if (checkDigit !== parseInt(cleanCPF.charAt(9))) return false;
sum = 0;
for (let i = 0; i < 10; i++) {
sum += parseInt(cleanCPF.charAt(i)) * (11 - i);
}
checkDigit = 11 - (sum % 11);
if (checkDigit === 10 || checkDigit === 11) checkDigit = 0;
if (checkDigit !== parseInt(cleanCPF.charAt(10))) return false;
return true;
};
const formatCPF = (value: string) => {
const cleanValue = value.replace(/\D/g, '');
return cleanValue
.replace(/(\d{3})(\d)/, '$1.$2')
.replace(/(\d{3})(\d)/, '$1.$2')
.replace(/(\d{3})(\d{1,2})/, '$1-$2')
.replace(/(-\d{2})\d+?$/, '$1');
};
const validateForm = () => {
const errors: {[key: string]: string} = {};
if (!formData.name.trim()) {
errors.name = 'Nome é obrigatório';
} else if (formData.name.trim().length < 2) {
errors.name = 'Nome deve ter pelo menos 2 caracteres';
}
if (!formData.email.trim()) {
errors.email = 'E-mail é obrigatório';
} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
errors.email = 'E-mail inválido';
}
if (!formData.cpf.trim()) {
errors.cpf = 'CPF é obrigatório';
} else if (!validateCPF(formData.cpf)) {
errors.cpf = 'CPF inválido';
}
if (!formData.password) {
errors.password = 'Senha é obrigatória';
} else if (formData.password.length < 6) {
errors.password = 'Senha deve ter pelo menos 6 caracteres';
}
if (!formData.confirmPassword) {
errors.confirmPassword = 'Confirmação de senha é obrigatória';
} else if (formData.password !== formData.confirmPassword) {
errors.confirmPassword = 'Senhas não conferem';
}
setFormErrors(errors);
return Object.keys(errors).length === 0;
};
const handleInputChange = (field: string, value: string) => {
if (field === 'cpf') {
value = formatCPF(value);
}
setFormData(prev => ({ ...prev, [field]: value }));
if (formErrors[field]) {
setFormErrors(prev => ({ ...prev, [field]: '' }));
}
};
const handleSubmitRegistration = async (e: React.FormEvent) => {
e.preventDefault();
if (!validateForm()) return;
setIsLoading(true);
try {
// Simular API call
await new Promise(resolve => setTimeout(resolve, 2000));
setShowSuccessMessage(true);
setTimeout(() => {
setCurrentPage('home');
setShowSuccessMessage(false);
setFormData({ name: '', email: '', cpf: '', password: '', confirmPassword: '' });
}, 3000);
} catch (error) {
console.error('Erro no cadastro:', error);
} finally {
setIsLoading(false);
}
};
if (currentPage === 'managerLogin') {
return (
<div className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-12">
{/* Background Pattern */}
<div className="absolute inset-0 opacity-10">
<div className="absolute inset-0" style={{
backgroundImage: 'radial-gradient(circle at 25% 25%, #fbbf24 0%, transparent 50%), radial-gradient(circle at 75% 75%, #fbbf24 0%, transparent 50%)',
backgroundSize: '400px 400px'
}}></div>
</div>
<div className="relative z-10 w-full max-w-md">
{/* Header */}
<div className="text-center mb-8">
<div className="text-3xl font-serif text-yellow-500 font-bold mb-2 flex items-center justify-center">
EventsPremium
<span className="ml-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-3 py-1 rounded-lg text-sm font-bold">PRO</span>
</div>
<h1 className="text-2xl font-semibold text-white mb-2">Área do Gestor</h1>
<p className="text-gray-400">Acesse seu painel de controle premium</p>
</div>
{/* Login Form */}
<div className="bg-black/80 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-8 shadow-2xl shadow-yellow-500/10">
<form onSubmit={(e) => { e.preventDefault(); setCurrentPage('managerDashboard'); }} className="space-y-6">
{/* E-mail */}
<div>
<label htmlFor="managerEmail" className="block text-sm font-medium text-white mb-2">
E-mail Corporativo
</label>
<div className="relative">
<input
type="email"
id="managerEmail"
value={managerLoginData.email}
onChange={(e) => setManagerLoginData(prev => ({ ...prev, email: e.target.value }))}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300"
placeholder="gestor@empresa.com"
required
/>
<i className="fas fa-building absolute right-4 top-1/2 transform -translate-y-1/2 text-yellow-500/60 text-sm"></i>
</div>
</div>
{/* Senha */}
<div>
<label htmlFor="managerPassword" className="block text-sm font-medium text-white mb-2">
Senha de Acesso
</label>
<div className="relative">
<input
type="password"
id="managerPassword"
value={managerLoginData.password}
onChange={(e) => setManagerLoginData(prev => ({ ...prev, password: e.target.value }))}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300"
placeholder="Digite sua senha"
required
/>
<i className="fas fa-shield-alt absolute right-4 top-1/2 transform -translate-y-1/2 text-yellow-500/60 text-sm"></i>
</div>
</div>
{/* Lembrar Login */}
<div className="flex items-center justify-between">
<label className="flex items-center cursor-pointer">
<input type="checkbox" className="mr-2 accent-yellow-500" />
<span className="text-sm text-gray-300">Manter-me conectado</span>
</label>
<button type="button" className="text-sm text-yellow-500 hover:text-yellow-400 transition-colors cursor-pointer">
Esqueci minha senha
</button>
</div>
{/* Botões */}
<div className="space-y-4">
<Button
type="submit"
className="!rounded-button whitespace-nowrap w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700 py-3 text-lg font-semibold transition-all duration-300 cursor-pointer hover:scale-105"
>
<i className="fas fa-crown mr-2"></i>
Acessar Dashboard PRO
</Button>
<Button
type="button"
onClick={() => setCurrentPage('home')}
className="!rounded-button whitespace-nowrap w-full bg-transparent border border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10 py-3 text-lg font-semibold transition-all duration-300 cursor-pointer"
>
Voltar ao Site
</Button>
</div>
</form>
</div>
{/* Security Features */}
<div className="mt-6 grid grid-cols-2 gap-4">
<div className="p-4 bg-black/40 rounded-xl border border-yellow-500/20 text-center">
<i className="fas fa-lock text-yellow-500 text-xl mb-2"></i>
<div className="text-xs text-gray-400">Criptografia SSL</div>
</div>
<div className="p-4 bg-black/40 rounded-xl border border-yellow-500/20 text-center">
<i className="fas fa-user-shield text-yellow-500 text-xl mb-2"></i>
<div className="text-xs text-gray-400">Autenticação 2FA</div>
</div>
</div>
{/* Pro Features Info */}
<div className="mt-6 p-4 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 rounded-xl border border-yellow-500/30">
<div className="flex items-center text-yellow-500 mb-2">
<i className="fas fa-star mr-2"></i>
<span className="text-sm font-semibold">Recursos Premium PRO</span>
</div>
<ul className="text-gray-300 text-xs space-y-1">
<li>• Dashboard avançado com analytics em tempo real</li>
<li>• Gestão completa de eventos e vendas</li>
<li>• Sistema de pulseiras inteligentes</li>
<li>• Relatórios detalhados e exportação</li>
</ul>
</div>
</div>
</div>
);
}
if (currentPage === 'managerDashboard') {
return (
<div className="min-h-screen bg-black text-white">
{/* Header Dashboard */}
<header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-yellow-500/20">
<div className="px-6 py-4 flex items-center justify-between">
<div className="flex items-center space-x-6">
<div className="text-2xl font-serif text-yellow-500 font-bold flex items-center">
EventsPremium
<span className="ml-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-3 py-1 rounded-lg text-sm font-bold">PRO</span>
</div>
<nav className="hidden md:flex items-center space-x-6">
<button
onClick={() => setCurrentPage('managerDashboard')}
className={`pb-1 font-semibold transition-colors duration-300 cursor-pointer ${
currentPage === 'managerDashboard' ? 'text-yellow-500 border-b-2 border-yellow-500' : 'text-white hover:text-yellow-500'
}`}
>
Dashboard
</button>
<button
onClick={() => setCurrentPage('createEvent')}
className={`pb-1 font-semibold transition-colors duration-300 cursor-pointer ${
currentPage === 'createEvent' ? 'text-yellow-500 border-b-2 border-yellow-500' : 'text-white hover:text-yellow-500'
}`}
>
Eventos
</button>
<button
onClick={() => setCurrentPage('salesDashboard')}
className={`pb-1 font-semibold transition-colors duration-300 cursor-pointer ${
currentPage === 'salesDashboard' ? 'text-yellow-500 border-b-2 border-yellow-500' : 'text-white hover:text-yellow-500'
}`}
>
Vendas
</button>
<button
onClick={() => setCurrentPage('participantsList')}
className={`pb-1 font-semibold transition-colors duration-300 cursor-pointer ${
currentPage === 'participantsList' ? 'text-yellow-500 border-b-2 border-yellow-500' : 'text-white hover:text-yellow-500'
}`}
>
Participantes
</button>
<button className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer">Relatórios</button>
<button className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer">Configurações</button>
</nav>
</div>
<div className="flex items-center space-x-4">
{/* Notifications */}
<button className="relative p-2 text-yellow-500 hover:bg-yellow-500/10 rounded-lg transition-colors cursor-pointer">
<i className="fas fa-bell text-lg"></i>
<span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs text-white">3</span>
</button>
{/* Profile */}
<div className="flex items-center space-x-3">
<div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center text-black font-bold">
<i className="fas fa-user-tie"></i>
</div>
<div className="text-right">
<div className="text-white font-semibold">João Manager</div>
<div className="text-gray-400 text-xs">Administrador PRO</div>
</div>
</div>
<Button
onClick={() => setCurrentPage('home')}
className="!rounded-button whitespace-nowrap bg-transparent border border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10 transition-all duration-300 cursor-pointer"
>
Sair
</Button>
</div>
</div>
</header>
{/* Main Dashboard Content */}
<main className="pt-20 p-6">
<div className="max-w-7xl mx-auto">
{/* Welcome Section */}
<div className="mb-8">
<h1 className="text-3xl font-serif text-white mb-2">Bem-vindo ao Dashboard PRO</h1>
<p className="text-gray-400">Gerencie seus eventos com ferramentas premium e analytics avançados</p>
</div>
{/* KPI Cards */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
{/* Total de Vendas */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 hover:border-yellow-500/60 transition-all duration-300">
<div className="flex items-center justify-between mb-4">
<div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
<i className="fas fa-chart-line text-green-500 text-xl"></i>
</div>
<div className="text-right">
<div className="text-green-500 text-sm font-semibold">+{managerStats.monthlyGrowth}%</div>
<div className="text-gray-400 text-xs">vs mês anterior</div>
</div>
</div>
<div>
<div className="text-2xl font-bold text-white mb-1">R$ {managerStats.totalSales.toLocaleString()}</div>
<div className="text-gray-400 text-sm">Vendas Totais</div>
</div>
</div>
{/* Ingressos Vendidos */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 hover:border-yellow-500/60 transition-all duration-300">
<div className="flex items-center justify-between mb-4">
<div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
<i className="fas fa-ticket-alt text-blue-500 text-xl"></i>
</div>
<div className="text-right">
<div className="text-blue-500 text-sm font-semibold">+12.3%</div>
<div className="text-gray-400 text-xs">vs mês anterior</div>
</div>
</div>
<div>
<div className="text-2xl font-bold text-white mb-1">{managerStats.totalTickets.toLocaleString()}</div>
<div className="text-gray-400 text-sm">Ingressos Vendidos</div>
</div>
</div>
{/* Eventos Ativos */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 hover:border-yellow-500/60 transition-all duration-300">
<div className="flex items-center justify-between mb-4">
<div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
<i className="fas fa-calendar-check text-yellow-500 text-xl"></i>
</div>
<div className="text-right">
<div className="text-yellow-500 text-sm font-semibold">{managerStats.activeEvents}/{managerStats.totalEvents}</div>
<div className="text-gray-400 text-xs">ativos/total</div>
</div>
</div>
<div>
<div className="text-2xl font-bold text-white mb-1">{managerStats.activeEvents}</div>
<div className="text-gray-400 text-sm">Eventos Ativos</div>
</div>
</div>
{/* Taxa de Ocupação */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 hover:border-yellow-500/60 transition-all duration-300">
<div className="flex items-center justify-between mb-4">
<div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
<i className="fas fa-users text-purple-500 text-xl"></i>
</div>
<div className="text-right">
<div className="text-purple-500 text-sm font-semibold">Excelente</div>
<div className="text-gray-400 text-xs">performance</div>
</div>
</div>
<div>
<div className="text-2xl font-bold text-white mb-1">87%</div>
<div className="text-gray-400 text-sm">Taxa de Ocupação</div>
</div>
</div>
</div>
{/* Charts Section */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
{/* Revenue Chart */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6">
<div className="flex items-center justify-between mb-6">
<h3 className="text-xl font-semibold text-white">Receita Mensal</h3>
<div className="flex items-center space-x-4">
<select className="bg-black/60 border border-yellow-500/30 rounded-lg px-3 py-1 text-white text-sm focus:outline-none cursor-pointer">
<option>Últimos 6 meses</option>
<option>Último ano</option>
</select>
</div>
</div>
<div className="h-64 bg-black/40 rounded-xl flex items-center justify-center">
<div className="text-center">
<i className="fas fa-chart-area text-yellow-500 text-4xl mb-4"></i>
<p className="text-gray-400">Gráfico de receita em desenvolvimento</p>
<p className="text-gray-500 text-sm">Analytics avançados em breve</p>
</div>
</div>
</div>
{/* Top Events */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6">
<h3 className="text-xl font-semibold text-white mb-6">Eventos Mais Vendidos</h3>
<div className="space-y-4">
{managerStats.topEvents.map((event, index) => (
<div key={index} className="flex items-center justify-between p-4 bg-black/40 rounded-xl">
<div className="flex-1">
<div className="text-white font-semibold mb-1">{event.name}</div>
<div className="flex items-center space-x-4">
<span className="text-gray-400 text-sm">{event.sold}/{event.total} vendidos</span>
<div className="flex-1 bg-black/60 rounded-full h-2 max-w-[100px]">
<div
className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
style={{ width: `${(event.sold / event.total) * 100}%` }}
></div>
</div>
</div>
</div>
<div className="text-right">
<div className="text-yellow-500 font-semibold">R$ {event.revenue.toLocaleString()}</div>
<div className="text-gray-400 text-sm">{Math.round((event.sold / event.total) * 100)}%</div>
</div>
</div>
))}
</div>
</div>
</div>
{/* Recent Sales & Quick Actions */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
{/* Recent Sales */}
<div className="lg:col-span-2 bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6">
<div className="flex items-center justify-between mb-6">
<h3 className="text-xl font-semibold text-white">Vendas Recentes</h3>
<Button className="!rounded-button whitespace-nowrap bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500/30 text-sm cursor-pointer">
Ver Todas
</Button>
</div>
<div className="overflow-x-auto">
<table className="w-full">
<thead>
<tr className="border-b border-yellow-500/20">
<th className="text-left text-gray-400 font-semibold py-3">Evento</th>
<th className="text-center text-gray-400 font-semibold py-3">Ingressos</th>
<th className="text-center text-gray-400 font-semibold py-3">Valor</th>
<th className="text-center text-gray-400 font-semibold py-3">Data</th>
<th className="text-center text-gray-400 font-semibold py-3">Status</th>
</tr>
</thead>
<tbody>
{managerStats.recentSales.map((sale) => (
<tr key={sale.id} className="border-b border-yellow-500/10 hover:bg-black/40 transition-colors">
<td className="py-4">
<div className="text-white font-medium">{sale.event}</div>
</td>
<td className="text-center py-4">
<span className="text-white">{sale.tickets}</span>
</td>
<td className="text-center py-4">
<span className="text-yellow-500 font-semibold">R$ {sale.value.toLocaleString()}</span>
</td>
<td className="text-center py-4">
<span className="text-gray-400 text-sm">{new Date(sale.date).toLocaleDateString('pt-BR')}</span>
</td>
<td className="text-center py-4">
<span className={`px-3 py-1 rounded-full text-xs font-semibold ${
sale.status === 'Confirmado'
? 'bg-green-500/20 text-green-500'
: 'bg-yellow-500/20 text-yellow-500'
}`}>
{sale.status}
</span>
</td>
</tr>
))}
</tbody>
</table>
</div>
</div>
{/* Quick Actions */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6">
<h3 className="text-xl font-semibold text-white mb-6">Ações Rápidas</h3>
<div className="space-y-4">
<Button
onClick={() => setCurrentPage('createEvent')}
className="!rounded-button whitespace-nowrap w-full bg-yellow-500 text-black hover:bg-yellow-600 py-3 transition-all duration-300 cursor-pointer flex items-center justify-center"
>
<i className="fas fa-plus mr-2"></i>
Criar Novo Evento
</Button>
<Button className="!rounded-button whitespace-nowrap w-full bg-black/60 border border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10 py-3 transition-all duration-300 cursor-pointer flex items-center justify-center">
<i className="fas fa-id-badge mr-2"></i>
Gerar Pulseiras
</Button>
<Button className="!rounded-button whitespace-nowrap w-full bg-black/60 border border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10 py-3 transition-all duration-300 cursor-pointer flex items-center justify-center">
<i className="fas fa-chart-bar mr-2"></i>
Relatório Completo
</Button>
<Button className="!rounded-button whitespace-nowrap w-full bg-black/60 border border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10 py-3 transition-all duration-300 cursor-pointer flex items-center justify-center">
<i className="fas fa-download mr-2"></i>
Exportar Dados
</Button>
</div>
{/* System Status */}
<div className="mt-8 p-4 bg-black/40 rounded-xl">
<h4 className="text-white font-semibold mb-4 flex items-center">
<i className="fas fa-server text-yellow-500 mr-2"></i>
Status do Sistema
</h4>
<div className="space-y-3">
<div className="flex items-center justify-between">
<span className="text-gray-400 text-sm">Vendas Online</span>
<div className="flex items-center">
<div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
<span className="text-green-500 text-sm">Ativo</span>
</div>
</div>
<div className="flex items-center justify-between">
<span className="text-gray-400 text-sm">Gateway Pagamento</span>
<div className="flex items-center">
<div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
<span className="text-green-500 text-sm">Ativo</span>
</div>
</div>
<div className="flex items-center justify-between">
<span className="text-gray-400 text-sm">Sistema Pulseiras</span>
<div className="flex items-center">
<div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
<span className="text-green-500 text-sm">Ativo</span>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</main>
</div>
);
}
if (currentPage === 'salesDashboard') {
return (
<div className="min-h-screen bg-black text-white">
{/* Header Dashboard */}
<header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-yellow-500/20">
<div className="px-6 py-4 flex items-center justify-between">
<div className="flex items-center space-x-6">
<div className="text-2xl font-serif text-yellow-500 font-bold flex items-center">
EventsPremium
<span className="ml-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-3 py-1 rounded-lg text-sm font-bold">PRO</span>
</div>
<nav className="hidden md:flex items-center space-x-6">
<button
onClick={() => setCurrentPage('managerDashboard')}
className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer"
>
Dashboard
</button>
<button
onClick={() => setCurrentPage('createEvent')}
className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer"
>
Eventos
</button>
<button className="text-yellow-500 border-b-2 border-yellow-500 pb-1 font-semibold">Dashboard de Vendas</button>
<button
onClick={() => setCurrentPage('participantsList')}
className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer"
>
Participantes
</button>
<button className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer">Relatórios</button>
</nav>
</div>
<div className="flex items-center space-x-4">
<div className="flex items-center space-x-3">
<div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center text-black font-bold">
<i className="fas fa-user-tie"></i>
</div>
<div className="text-right">
<div className="text-white font-semibold">João Manager</div>
<div className="text-gray-400 text-xs">Administrador PRO</div>
</div>
</div>
<Button
onClick={() => setCurrentPage('managerDashboard')}
className="!rounded-button whitespace-nowrap bg-transparent border border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10 transition-all duration-300 cursor-pointer"
>
Voltar ao Dashboard
</Button>
</div>
</div>
</header>

{/* Main Content */}
<main className="pt-20 p-6">
<div className="max-w-7xl mx-auto">
{/* Header Section */}
<div className="mb-8">
<h1 className="text-3xl font-serif text-white mb-2 flex items-center">
<i className="fas fa-chart-line text-yellow-500 mr-3"></i>
Dashboard de Vendas
</h1>
<p className="text-gray-400">Acompanhe suas vendas em tempo real com métricas detalhadas</p>
</div>

{/* Real-time Status */}
<div className="mb-8 bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-4">
<div className="flex items-center justify-between">
<div className="flex items-center space-x-4">
<div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
<span className="text-green-500 font-semibold">Sistema Online</span>
<span className="text-gray-400">|</span>
<span className="text-white">Última atualização: agora</span>
</div>
<div className="flex items-center space-x-6">
<div className="text-center">
<div className="text-yellow-500 font-bold text-lg">127</div>
<div className="text-gray-400 text-xs">Vendas hoje</div>
</div>
<div className="text-center">
<div className="text-green-500 font-bold text-lg">R$ 43.2K</div>
<div className="text-gray-400 text-xs">Faturamento hoje</div>
</div>
</div>
</div>
</div>

{/* KPIs Dashboard */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
{/* Total Faturado */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 hover:border-yellow-500/60 transition-all duration-300">
<div className="flex items-center justify-between mb-4">
<div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
<i className="fas fa-dollar-sign text-green-500 text-xl"></i>
</div>
<div className="text-right">
<div className="text-green-500 text-sm font-semibold">+{managerStats.salesData.monthlyGrowth}%</div>
<div className="text-gray-400 text-xs">vs mês anterior</div>
</div>
</div>
<div>
<div className="text-2xl font-bold text-white mb-1">R$ {managerStats.salesData.totalRevenue.toLocaleString()}</div>
<div className="text-gray-400 text-sm">Total Faturado</div>
</div>
</div>

{/* Vendas Confirmadas */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 hover:border-yellow-500/60 transition-all duration-300">
<div className="flex items-center justify-between mb-4">
<div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
<i className="fas fa-check-circle text-blue-500 text-xl"></i>
</div>
<div className="text-right">
<div className="text-blue-500 text-sm font-semibold">93.2%</div>
<div className="text-gray-400 text-xs">taxa conversão</div>
</div>
</div>
<div>
<div className="text-2xl font-bold text-white mb-1">R$ {managerStats.salesData.confirmedSales.toLocaleString()}</div>
<div className="text-gray-400 text-sm">Vendas Confirmadas</div>
</div>
</div>

{/* Vendas Pendentes */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 hover:border-yellow-500/60 transition-all duration-300">
<div className="flex items-center justify-between mb-4">
<div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
<i className="fas fa-clock text-yellow-500 text-xl"></i>
</div>
<div className="text-right">
<div className="text-yellow-500 text-sm font-semibold">6.8%</div>
<div className="text-gray-400 text-xs">do total</div>
</div>
</div>
<div>
<div className="text-2xl font-bold text-white mb-1">R$ {managerStats.salesData.pendingSales.toLocaleString()}</div>
<div className="text-gray-400 text-sm">Vendas Pendentes</div>
</div>
</div>

{/* Estornos */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 hover:border-yellow-500/60 transition-all duration-300">
<div className="flex items-center justify-between mb-4">
<div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
<i className="fas fa-undo text-red-500 text-xl"></i>
</div>
<div className="text-right">
<div className="text-red-500 text-sm font-semibold">1.6%</div>
<div className="text-gray-400 text-xs">taxa estorno</div>
</div>
</div>
<div>
<div className="text-2xl font-bold text-white mb-1">R$ {managerStats.salesData.refundedSales.toLocaleString()}</div>
<div className="text-gray-400 text-sm">Estornos</div>
</div>
</div>
</div>

{/* Charts Section */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
{/* Revenue Chart */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6">
<div className="flex items-center justify-between mb-6">
<h3 className="text-xl font-semibold text-white flex items-center">
<i className="fas fa-chart-area text-yellow-500 mr-2"></i>
Faturamento por Período
</h3>
<div className="flex items-center space-x-4">
<select className="bg-black/60 border border-yellow-500/30 rounded-lg px-3 py-1 text-white text-sm focus:outline-none cursor-pointer">
<option>Últimos 7 dias</option>
<option>Últimos 30 dias</option>
<option>Últimos 3 meses</option>
</select>
</div>
</div>
<div className="h-80 bg-black/40 rounded-xl p-4">
<div className="h-full flex items-end justify-between space-x-2">
{Array.from({ length: 7 }, (_, i) => {
const height = Math.random() * 80 + 20;
const value = Math.random() * 15000 + 5000;
return (
<div key={i} className="flex-1 flex flex-col items-center">
<div className="text-yellow-500 text-xs mb-2">R$ {value.toFixed(0)}</div>
<div
className="w-full bg-gradient-to-t from-yellow-500 to-yellow-600 rounded-t"
style={{ height: `${height}%` }}
></div>
<div className="text-gray-400 text-xs mt-2">
{new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR', { weekday: 'short' })}
</div>
</div>
);
})}
</div>
</div>
</div>

{/* Sales Status Chart */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6">
<h3 className="text-xl font-semibold text-white mb-6 flex items-center">
<i className="fas fa-chart-pie text-yellow-500 mr-2"></i>
Status das Vendas
</h3>
<div className="grid grid-cols-2 gap-6">
<div className="space-y-4">
<div className="flex items-center">
<div className="w-4 h-4 bg-green-500 rounded mr-3"></div>
<div>
<div className="text-white font-semibold">Confirmadas</div>
<div className="text-gray-400 text-sm">93.2% - R$ 2.65M</div>
</div>
</div>
<div className="flex items-center">
<div className="w-4 h-4 bg-yellow-500 rounded mr-3"></div>
<div>
<div className="text-white font-semibold">Pendentes</div>
<div className="text-gray-400 text-sm">6.8% - R$ 192K</div>
</div>
</div>
<div className="flex items-center">
<div className="w-4 h-4 bg-red-500 rounded mr-3"></div>
<div>
<div className="text-white font-semibold">Estornadas</div>
<div className="text-gray-400 text-sm">1.6% - R$ 45K</div>
</div>
</div>
</div>
<div className="flex items-center justify-center">
<div className="relative w-32 h-32">
<div className="w-32 h-32 rounded-full border-8 border-green-500"></div>
<div className="absolute inset-0 w-32 h-32 rounded-full border-8 border-yellow-500 border-l-transparent border-b-transparent" style={{ transform: 'rotate(335deg)' }}></div>
<div className="absolute inset-0 w-32 h-32 rounded-full border-8 border-red-500 border-l-transparent border-b-transparent border-r-transparent" style={{ transform: 'rotate(354deg)' }}></div>
<div className="absolute inset-0 flex items-center justify-center">
<div className="text-center">
<div className="text-2xl font-bold text-white">93%</div>
<div className="text-xs text-gray-400">Sucesso</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>

{/* Detailed Sales Table */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl overflow-hidden">
<div className="p-6 border-b border-yellow-500/20">
<div className="flex items-center justify-between">
<h3 className="text-xl font-semibold text-white flex items-center">
<i className="fas fa-table text-yellow-500 mr-2"></i>
Vendas Detalhadas - Tempo Real
</h3>
<div className="flex items-center space-x-4">
<div className="flex items-center space-x-2">
<div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
<span className="text-green-500 text-sm">Atualizando...</span>
</div>
<Button className="!rounded-button whitespace-nowrap bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500/30 text-sm cursor-pointer">
<i className="fas fa-download mr-2"></i>
Exportar
</Button>
</div>
</div>
</div>

<div className="overflow-x-auto">
<table className="w-full">
<thead>
<tr className="border-b border-yellow-500/20">
<th className="text-left text-gray-400 font-semibold py-3">Data/Hora</th>
<th className="text-left text-gray-400 font-semibold py-3">Evento</th>
<th className="text-center text-gray-400 font-semibold py-3">Ingressos</th>
<th className="text-center text-gray-400 font-semibold py-3">Valor Total</th>
<th className="text-center text-gray-400 font-semibold py-3">Status</th>
<th className="text-center text-gray-400 font-semibold py-3">Método</th>
<th className="text-center text-gray-400 font-semibold py-3">Ações</th>
</tr>
</thead>
<tbody>
{managerStats.recentSales.map((sale) => (
<tr key={sale.id} className="border-b border-yellow-500/10 hover:bg-black/40 transition-colors">
<td className="py-4">
<div>
<div className="text-white font-medium">{new Date(sale.date).toLocaleDateString('pt-BR')}</div>
<div className="text-gray-400 text-sm">{new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</div>
</div>
</td>
<td className="py-4">
<div className="text-white font-medium">{sale.event}</div>
</td>
<td className="text-center py-4">
<span className="text-white">{sale.tickets}</span>
</td>
<td className="text-center py-4">
<span className="text-yellow-500 font-semibold">R$ {sale.value.toLocaleString()}</span>
</td>
<td className="text-center py-4">
<span className={`px-3 py-1 rounded-full text-xs font-semibold ${
sale.status === 'Confirmado'
? 'bg-green-500/20 text-green-500'
: sale.status === 'Pendente'
? 'bg-yellow-500/20 text-yellow-500'
: 'bg-red-500/20 text-red-500'
}`}>
{sale.status}
</span>
</td>
<td className="text-center py-4">
<div className="flex items-center justify-center">
<i className="fas fa-credit-card text-gray-400 mr-1"></i>
<span className="text-gray-400 text-sm">Cartão</span>
</div>
</td>
<td className="text-center py-4">
<div className="flex items-center justify-center space-x-2">
<button className="text-yellow-500 hover:text-yellow-400 cursor-pointer">
<i className="fas fa-eye"></i>
</button>
<button className="text-blue-500 hover:text-blue-400 cursor-pointer">
<i className="fas fa-edit"></i>
</button>
</div>
</td>
</tr>
))}
</tbody>
</table>
</div>
</div>
</div>
</main>
</div>
);
}

if (currentPage === 'participantsList') {
return (
<div className="min-h-screen bg-black text-white">
{/* Header Dashboard */}
<header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-yellow-500/20">
<div className="px-6 py-4 flex items-center justify-between">
<div className="flex items-center space-x-6">
<div className="text-2xl font-serif text-yellow-500 font-bold flex items-center">
EventsPremium
<span className="ml-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-3 py-1 rounded-lg text-sm font-bold">PRO</span>
</div>
<nav className="hidden md:flex items-center space-x-6">
<button
onClick={() => setCurrentPage('managerDashboard')}
className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer"
>
Dashboard
</button>
<button
onClick={() => setCurrentPage('createEvent')}
className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer"
>
Eventos
</button>
<button
onClick={() => setCurrentPage('salesDashboard')}
className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer"
>
Vendas
</button>
<button className="text-yellow-500 border-b-2 border-yellow-500 pb-1 font-semibold">Lista de Participantes</button>
<button className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer">Relatórios</button>
</nav>
</div>
<div className="flex items-center space-x-4">
<div className="flex items-center space-x-3">
<div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center text-black font-bold">
<i className="fas fa-user-tie"></i>
</div>
<div className="text-right">
<div className="text-white font-semibold">João Manager</div>
<div className="text-gray-400 text-xs">Administrador PRO</div>
</div>
</div>
<Button
onClick={() => setCurrentPage('managerDashboard')}
className="!rounded-button whitespace-nowrap bg-transparent border border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10 transition-all duration-300 cursor-pointer"
>
Voltar ao Dashboard
</Button>
</div>
</div>
</header>

{/* Main Content */}
<main className="pt-20 p-6">
<div className="max-w-7xl mx-auto">
{/* Header Section */}
<div className="mb-8">
<h1 className="text-3xl font-serif text-white mb-2 flex items-center">
<i className="fas fa-users text-yellow-500 mr-3"></i>
Lista de Participantes
</h1>
<p className="text-gray-400">Gerencie participantes, pulseiras e status de check-in em tempo real</p>
</div>

{/* Stats Cards */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6">
<div className="flex items-center justify-between">
<div>
<div className="text-2xl font-bold text-white">{managerStats.participants.length}</div>
<div className="text-gray-400 text-sm">Total Participantes</div>
</div>
<div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
<i className="fas fa-users text-blue-500 text-xl"></i>
</div>
</div>
</div>

<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6">
<div className="flex items-center justify-between">
<div>
<div className="text-2xl font-bold text-white">{managerStats.participants.filter(p => p.checkedIn).length}</div>
<div className="text-gray-400 text-sm">Check-ins Realizados</div>
</div>
<div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
<i className="fas fa-check-circle text-green-500 text-xl"></i>
</div>
</div>
</div>

<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6">
<div className="flex items-center justify-between">
<div>
<div className="text-2xl font-bold text-white">{managerStats.participants.filter(p => p.status === 'Confirmado').length}</div>
<div className="text-gray-400 text-sm">Status Confirmado</div>
</div>
<div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
<i className="fas fa-id-badge text-yellow-500 text-xl"></i>
</div>
</div>
</div>

<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6">
<div className="flex items-center justify-between">
<div>
<div className="text-2xl font-bold text-white">{managerStats.participants.filter(p => p.status === 'Pendente').length}</div>
<div className="text-gray-400 text-sm">Pendentes</div>
</div>
<div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
<i className="fas fa-hourglass-half text-orange-500 text-xl"></i>
</div>
</div>
</div>
</div>

{/* Search and Filters */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 mb-8">
<div className="flex flex-col lg:flex-row gap-4">
{/* Search */}
<div className="flex-1">
<div className="relative">
<input
type="text"
placeholder="Buscar por nome, e-mail ou código da pulseira..."
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-6 py-3 text-white placeholder-gray-400 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300"
/>
<i className="fas fa-search absolute right-4 top-1/2 transform -translate-y-1/2 text-yellow-500"></i>
</div>
</div>

{/* Filters */}
<div className="flex flex-wrap gap-4">
<select className="bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white focus:border-yellow-500 focus:outline-none cursor-pointer min-w-[150px]">
<option value="">Todos os Eventos</option>
<option value="concerto">Concerto Sinfônico Premium</option>
<option value="summit">Summit de Inovação</option>
<option value="arte">Exposição de Arte</option>
<option value="gastronomia">Jantar Gastronômico</option>
</select>

<select className="bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white focus:border-yellow-500 focus:outline-none cursor-pointer min-w-[140px]">
<option value="">Todos os Status</option>
<option value="confirmado">Confirmado</option>
<option value="pendente">Pendente</option>
<option value="cancelado">Cancelado</option>
</select>

<select className="bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white focus:border-yellow-500 focus:outline-none cursor-pointer min-w-[140px]">
<option value="">Check-in</option>
<option value="realizado">Realizado</option>
<option value="pendente">Pendente</option>
</select>

<Button className="!rounded-button whitespace-nowrap bg-yellow-500 text-black hover:bg-yellow-600 px-6 transition-all duration-300 cursor-pointer">
<i className="fas fa-download mr-2"></i>
Exportar Lista
</Button>
</div>
</div>
</div>

{/* Participants Table */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl overflow-hidden">
<div className="p-6 border-b border-yellow-500/20">
<div className="flex items-center justify-between">
<h3 className="text-xl font-semibold text-white flex items-center">
<i className="fas fa-list text-yellow-500 mr-2"></i>
Participantes Cadastrados
</h3>
<div className="flex items-center space-x-4">
<span className="text-gray-400 text-sm">{managerStats.participants.length} registros encontrados</span>
<div className="flex items-center space-x-2">
<div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
<span className="text-green-500 text-sm">Atualização em tempo real</span>
</div>
</div>
</div>
</div>

<div className="overflow-x-auto">
<table className="w-full">
<thead>
<tr className="border-b border-yellow-500/20 bg-black/40">
<th className="text-left text-gray-400 font-semibold py-4 px-6">Participante</th>
<th className="text-left text-gray-400 font-semibold py-4 px-6">Evento</th>
<th className="text-center text-gray-400 font-semibold py-4 px-6">Pulseira</th>
<th className="text-center text-gray-400 font-semibold py-4 px-6">Tipo Ingresso</th>
<th className="text-center text-gray-400 font-semibold py-4 px-6">Status</th>
<th className="text-center text-gray-400 font-semibold py-4 px-6">Check-in</th>
<th className="text-center text-gray-400 font-semibold py-4 px-6">Ações</th>
</tr>
</thead>
<tbody>
{managerStats.participants.map((participant) => (
<tr key={participant.id} className="border-b border-yellow-500/10 hover:bg-black/40 transition-colors">
<td className="py-4 px-6">
<div>
<div className="text-white font-medium">{participant.name}</div>
<div className="text-gray-400 text-sm">{participant.email}</div>
<div className="text-gray-500 text-xs">Compra: {new Date(participant.purchaseDate).toLocaleDateString('pt-BR')}</div>
</div>
</td>
<td className="py-4 px-6">
<div className="text-white font-medium">{participant.event}</div>
</td>
<td className="text-center py-4 px-6">
<div className="flex flex-col items-center">
<span className="text-yellow-500 font-mono font-bold">{participant.bracelet}</span>
<div className="flex items-center mt-1">
<div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
<span className="text-green-500 text-xs">Ativa</span>
</div>
</div>
</td>
<td className="text-center py-4 px-6">
<span className={`px-2 py-1 rounded text-xs font-semibold ${
participant.ticketType === 'VIP'
? 'bg-purple-500/20 text-purple-500'
: participant.ticketType === 'Premium'
? 'bg-yellow-500/20 text-yellow-500'
: 'bg-blue-500/20 text-blue-500'
}`}>
{participant.ticketType}
</span>
</td>
<td className="text-center py-4 px-6">
<span className={`px-3 py-1 rounded-full text-xs font-semibold ${
participant.status === 'Confirmado'
? 'bg-green-500/20 text-green-500'
: participant.status === 'Pendente'
? 'bg-yellow-500/20 text-yellow-500'
: 'bg-red-500/20 text-red-500'
}`}>
{participant.status}
</span>
</td>
<td className="text-center py-4 px-6">
<div className="flex flex-col items-center">
{participant.checkedIn ? (
<div className="flex items-center">
<i className="fas fa-check-circle text-green-500 mr-1"></i>
<span className="text-green-500 text-sm">Realizado</span>
</div>
) : (
<div className="flex items-center">
<i className="fas fa-clock text-gray-400 mr-1"></i>
<span className="text-gray-400 text-sm">Pendente</span>
</div>
)}
</div>
</td>
<td className="text-center py-4 px-6">
<div className="flex items-center justify-center space-x-2">
<button className="text-yellow-500 hover:text-yellow-400 cursor-pointer p-2 rounded hover:bg-yellow-500/10 transition-colors" title="Ver Detalhes">
<i className="fas fa-eye"></i>
</button>
<button className="text-blue-500 hover:text-blue-400 cursor-pointer p-2 rounded hover:bg-blue-500/10 transition-colors" title="Editar">
<i className="fas fa-edit"></i>
</button>
<button className="text-green-500 hover:text-green-400 cursor-pointer p-2 rounded hover:bg-green-500/10 transition-colors" title="Check-in Manual">
<i className="fas fa-qrcode"></i>
</button>
</div>
</td>
</tr>
))}
</tbody>
</table>
</div>

{/* Table Footer */}
<div className="p-6 border-t border-yellow-500/20 bg-black/40">
<div className="flex items-center justify-between">
<div className="flex items-center space-x-4">
<span className="text-gray-400 text-sm">Exibindo 1-10 de {managerStats.participants.length} participantes</span>
</div>
<div className="flex items-center space-x-2">
<button className="w-10 h-10 bg-black/60 border border-yellow-500/30 rounded-lg flex items-center justify-center text-yellow-500 hover:bg-yellow-500/20 transition-colors cursor-pointer">
<i className="fas fa-chevron-left"></i>
</button>
<button className="w-10 h-10 bg-yellow-500 text-black rounded-lg flex items-center justify-center font-semibold">1</button>
<button className="w-10 h-10 bg-black/60 border border-yellow-500/30 rounded-lg flex items-center justify-center text-yellow-500 hover:bg-yellow-500/20 transition-colors cursor-pointer">2</button>
<button className="w-10 h-10 bg-black/60 border border-yellow-500/30 rounded-lg flex items-center justify-center text-yellow-500 hover:bg-yellow-500/20 transition-colors cursor-pointer">
<i className="fas fa-chevron-right"></i>
</button>
</div>
</div>
</div>
</div>

{/* Quick Actions */}
<div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6">
<h4 className="text-white font-semibold mb-4 flex items-center">
<i className="fas fa-bolt text-yellow-500 mr-2"></i>
Ações Rápidas
</h4>
<div className="space-y-3">
<Button className="!rounded-button whitespace-nowrap w-full bg-green-500/20 border border-green-500/40 text-green-500 hover:bg-green-500/30 cursor-pointer">
<i className="fas fa-check-double mr-2"></i>
Check-in em Massa
</Button>
<Button className="!rounded-button whitespace-nowrap w-full bg-blue-500/20 border border-blue-500/40 text-blue-500 hover:bg-blue-500/30 cursor-pointer">
<i className="fas fa-envelope mr-2"></i>
Enviar Lembrete
</Button>
<Button className="!rounded-button whitespace-nowrap w-full bg-purple-500/20 border border-purple-500/40 text-purple-500 hover:bg-purple-500/30 cursor-pointer">
<i className="fas fa-id-badge mr-2"></i>
Gerar Pulseiras
</Button>
</div>
</div>

<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6">
<h4 className="text-white font-semibold mb-4 flex items-center">
<i className="fas fa-chart-bar text-yellow-500 mr-2"></i>
Estatísticas Check-in
</h4>
<div className="space-y-3">
<div className="flex justify-between">
<span className="text-gray-400">Taxa de Check-in:</span>
<span className="text-green-500 font-semibold">
{Math.round((managerStats.participants.filter(p => p.checkedIn).length / managerStats.participants.length) * 100)}%
</span>
</div>
<div className="flex justify-between">
<span className="text-gray-400">Confirmados:</span>
<span className="text-white font-semibold">{managerStats.participants.filter(p => p.status === 'Confirmado').length}</span>
</div>
<div className="flex justify-between">
<span className="text-gray-400">Pendentes:</span>
<span className="text-yellow-500 font-semibold">{managerStats.participants.filter(p => p.status === 'Pendente').length}</span>
</div>
</div>
</div>

<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6">
<h4 className="text-white font-semibold mb-4 flex items-center">
<i className="fas fa-download text-yellow-500 mr-2"></i>
Exportações
</h4>
<div className="space-y-3">
<Button className="!rounded-button whitespace-nowrap w-full bg-yellow-500/20 border border-yellow-500/40 text-yellow-500 hover:bg-yellow-500/30 cursor-pointer">
<i className="fas fa-file-excel mr-2"></i>
Excel (.xlsx)
</Button>
<Button className="!rounded-button whitespace-nowrap w-full bg-yellow-500/20 border border-yellow-500/40 text-yellow-500 hover:bg-yellow-500/30 cursor-pointer">
<i className="fas fa-file-csv mr-2"></i>
CSV (.csv)
</Button>
<Button className="!rounded-button whitespace-nowrap w-full bg-yellow-500/20 border border-yellow-500/40 text-yellow-500 hover:bg-yellow-500/30 cursor-pointer">
<i className="fas fa-file-pdf mr-2"></i>
PDF (.pdf)
</Button>
</div>
</div>
</div>
</div>
</main>
</div>
);
}

if (currentPage === 'createEvent') {
return (
<div className="min-h-screen bg-black text-white">
{/* Header Dashboard */}
<header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-yellow-500/20">
<div className="px-6 py-4 flex items-center justify-between">
<div className="flex items-center space-x-6">
<div className="text-2xl font-serif text-yellow-500 font-bold flex items-center">
EventsPremium
<span className="ml-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-3 py-1 rounded-lg text-sm font-bold">PRO</span>
</div>
<nav className="hidden md:flex items-center space-x-6">
<button
onClick={() => setCurrentPage('managerDashboard')}
className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer"
>
Dashboard
</button>
<button className="text-yellow-500 border-b-2 border-yellow-500 pb-1 font-semibold">Criar Evento</button>
<button
onClick={() => setCurrentPage('salesDashboard')}
className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer"
>
Vendas
</button>
<button
onClick={() => setCurrentPage('participantsList')}
className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer"
>
Participantes
</button>
<button className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer">Relatórios</button>
</nav>
</div>
<div className="flex items-center space-x-4">
<div className="flex items-center space-x-3">
<div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center text-black font-bold">
<i className="fas fa-user-tie"></i>
</div>
<div className="text-right">
<div className="text-white font-semibold">João Manager</div>
<div className="text-gray-400 text-xs">Administrador PRO</div>
</div>
</div>
<Button
onClick={() => setCurrentPage('managerDashboard')}
className="!rounded-button whitespace-nowrap bg-transparent border border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10 transition-all duration-300 cursor-pointer"
>
Voltar ao Dashboard
</Button>
</div>
</div>
</header>
{/* Main Content */}
<main className="pt-20 p-6">
<div className="max-w-4xl mx-auto">
{/* Header Section */}
<div className="mb-8">
<h1 className="text-3xl font-serif text-white mb-2">Criar Novo Evento</h1>
<p className="text-gray-400">Preencha as informações para criar seu evento premium</p>
</div>
{/* Progress Steps */}
<div className="mb-8">
<div className="flex items-center justify-between bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6">
{[
{ step: 1, title: 'Informações Básicas', icon: 'fas fa-info-circle' },
{ step: 2, title: 'Descrição', icon: 'fas fa-file-alt' },
{ step: 3, title: 'Ingressos', icon: 'fas fa-ticket-alt' },
{ step: 4, title: 'Lotes de Venda', icon: 'fas fa-tags' }
].map((item, index) => (
<div key={item.step} className="flex items-center">
<div className={`flex items-center space-x-3 ${
eventFormStep >= item.step ? 'text-yellow-500' : 'text-gray-400'
}`}>
<div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
eventFormStep >= item.step
? 'bg-yellow-500 border-yellow-500 text-black'
: 'border-gray-400 text-gray-400'
}`}>
{eventFormStep > item.step ? (
<i className="fas fa-check text-sm"></i>
) : (
<i className={`${item.icon} text-sm`}></i>
)}
</div>
<div>
<div className="font-semibold">{item.title}</div>
<div className="text-xs opacity-70">Etapa {item.step}</div>
</div>
</div>
{index < 3 && (
<div className={`flex-1 h-px mx-4 transition-colors duration-300 ${
eventFormStep > item.step ? 'bg-yellow-500' : 'bg-gray-600'
}`}></div>
)}
</div>
))}
</div>
</div>
{/* Form Content */}
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-8">
{/* Etapa 1 - Informações Básicas */}
{eventFormStep === 1 && (
<div className="space-y-6">
<h3 className="text-2xl font-serif text-yellow-500 mb-6">Informações Básicas do Evento</h3>
{/* Nome do Evento */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
<div>
<label className="block text-sm font-medium text-white mb-2">
Nome do Evento *
</label>
<input
type="text"
value={eventFormData.name}
onChange={(e) => setEventFormData(prev => ({ ...prev, name: e.target.value }))}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300"
placeholder="Digite o nome do evento"
maxLength={100}
/>
</div>
{/* Categoria */}
<div>
<label className="block text-sm font-medium text-white mb-2">
Categoria *
</label>
<select
value={eventFormData.category}
onChange={(e) => setEventFormData(prev => ({ ...prev, category: e.target.value }))}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300 cursor-pointer"
>
<option value="">Selecione uma categoria</option>
<option value="Música">Música</option>
<option value="Negócios">Negócios</option>
<option value="Arte">Arte</option>
<option value="Gastronomia">Gastronomia</option>
<option value="Tecnologia">Tecnologia</option>
<option value="Esportes">Esportes</option>
<option value="Teatro">Teatro</option>
<option value="Cinema">Cinema</option>
<option value="Dança">Dança</option>
<option value="Literatura">Literatura</option>
</select>
</div>
</div>
{/* Local */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
<div>
<label className="block text-sm font-medium text-white mb-2">
Cidade *
</label>
<select
value={eventFormData.city}
onChange={(e) => setEventFormData(prev => ({ ...prev, city: e.target.value }))}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300 cursor-pointer"
>
<option value="">Selecione a cidade</option>
<option value="São Paulo">São Paulo</option>
<option value="Rio de Janeiro">Rio de Janeiro</option>
<option value="Belo Horizonte">Belo Horizonte</option>
<option value="Brasília">Brasília</option>
<option value="Salvador">Salvador</option>
<option value="Curitiba">Curitiba</option>
<option value="Recife">Recife</option>
<option value="Porto Alegre">Porto Alegre</option>
</select>
</div>
<div>
<label className="block text-sm font-medium text-white mb-2">
Local do Evento *
</label>
<input
type="text"
value={eventFormData.venue}
onChange={(e) => setEventFormData(prev => ({ ...prev, venue: e.target.value }))}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300"
placeholder="Ex: Teatro Municipal"
maxLength={100}
/>
</div>
</div>
{/* Endereço */}
<div>
<label className="block text-sm font-medium text-white mb-2">
Endereço Completo *
</label>
<input
type="text"
value={eventFormData.address}
onChange={(e) => setEventFormData(prev => ({ ...prev, address: e.target.value }))}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300"
placeholder="Rua, número, bairro, CEP"
maxLength={200}
/>
</div>
{/* Data e Horários */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
<div>
<label className="block text-sm font-medium text-white mb-2">
Data do Evento *
</label>
<input
type="date"
value={eventFormData.date}
onChange={(e) => setEventFormData(prev => ({ ...prev, date: e.target.value }))}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300 cursor-pointer"
/>
</div>
<div>
<label className="block text-sm font-medium text-white mb-2">
Horário de Início *
</label>
<input
type="time"
value={eventFormData.startTime}
onChange={(e) => setEventFormData(prev => ({ ...prev, startTime: e.target.value }))}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300 cursor-pointer"
/>
</div>
<div>
<label className="block text-sm font-medium text-white mb-2">
Horário de Término *
</label>
<input
type="time"
value={eventFormData.endTime}
onChange={(e) => setEventFormData(prev => ({ ...prev, endTime: e.target.value }))}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300 cursor-pointer"
/>
</div>
</div>
{/* Capacidade e Classificação */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
<div>
<label className="block text-sm font-medium text-white mb-2">
Capacidade Total *
</label>
<input
type="number"
value={eventFormData.capacity}
onChange={(e) => setEventFormData(prev => ({ ...prev, capacity: e.target.value }))}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300"
placeholder="Ex: 500"
min="1"
max="50000"
/>
</div>
<div>
<label className="block text-sm font-medium text-white mb-2">
Classificação Etária *
</label>
<select
value={eventFormData.ageRating}
onChange={(e) => setEventFormData(prev => ({ ...prev, ageRating: e.target.value }))}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300 cursor-pointer"
>
<option value="">Selecione a classificação</option>
<option value="Livre">Livre</option>
<option value="10 anos">10 anos</option>
<option value="12 anos">12 anos</option>
<option value="14 anos">14 anos</option>
<option value="16 anos">16 anos</option>
<option value="18 anos">18 anos</option>
</select>
</div>
</div>
</div>
)}
{/* Etapa 2 - Descrição */}
{eventFormStep === 2 && (
<div className="space-y-6">
<h3 className="text-2xl font-serif text-yellow-500 mb-6">Descrição e Detalhes</h3>
{/* Descrição do Evento */}
<div>
<label className="block text-sm font-medium text-white mb-2">
Descrição do Evento *
</label>
<textarea
value={eventFormData.description}
onChange={(e) => setEventFormData(prev => ({ ...prev, description: e.target.value }))}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300 resize-none"
placeholder="Descreva seu evento de forma detalhada e atrativa..."
rows={6}
maxLength={500}
/>
<div className="text-right text-gray-400 text-sm mt-1">
{eventFormData.description.length}/500 caracteres
</div>
</div>
{/* Destaques do Evento */}
<div>
<label className="block text-sm font-medium text-white mb-4">
Principais Destaques (máximo 3)
</label>
<div className="space-y-3">
{eventFormData.highlights.map((highlight, index) => (
<div key={index} className="flex items-center space-x-3">
<div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center text-yellow-500 font-semibold text-sm">
{index + 1}
</div>
<input
type="text"
value={highlight}
onChange={(e) => {
const newHighlights = [...eventFormData.highlights];
newHighlights[index] = e.target.value;
setEventFormData(prev => ({ ...prev, highlights: newHighlights }));
}}
className="flex-1 bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300"
placeholder={`Destaque ${index + 1} (ex: Artistas Internacionais)`}
maxLength={100}
/>
</div>
))}
</div>
</div>
{/* Informações do Organizador */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
<div>
<label className="block text-sm font-medium text-white mb-2">
Nome do Organizador *
</label>
<input
type="text"
value={eventFormData.organizerName}
onChange={(e) => setEventFormData(prev => ({ ...prev, organizerName: e.target.value }))}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300"
placeholder="Nome da empresa ou organizador"
maxLength={100}
/>
</div>
<div>
<label className="block text-sm font-medium text-white mb-2">
Contato do Organizador *
</label>
<input
type="text"
value={eventFormData.organizerContact}
onChange={(e) => setEventFormData(prev => ({ ...prev, organizerContact: e.target.value }))}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300"
placeholder="E-mail ou telefone"
maxLength={100}
/>
</div>
</div>
</div>
)}
{/* Etapa 3 - Categorias de Ingressos */}
{eventFormStep === 3 && (
<div className="space-y-6">
<h3 className="text-2xl font-serif text-yellow-500 mb-6">Categorias de Ingressos</h3>
<div className="space-y-6">
{eventFormData.ticketCategories.map((ticket, index) => (
<div key={ticket.id} className="bg-black/40 border border-yellow-500/20 rounded-xl p-6">
<div className="flex items-center justify-between mb-4">
<h4 className="text-lg font-semibold text-white flex items-center">
<i className="fas fa-ticket-alt text-yellow-500 mr-3"></i>
Categoria {index + 1}
</h4>
{eventFormData.ticketCategories.length > 1 && (
<button
onClick={() => {
const newCategories = eventFormData.ticketCategories.filter((_, i) => i !== index);
setEventFormData(prev => ({ ...prev, ticketCategories: newCategories }));
}}
className="text-red-400 hover:text-red-300 transition-colors cursor-pointer"
>
<i className="fas fa-trash"></i>
</button>
)}
</div>
<div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
<div>
<label className="block text-sm font-medium text-white mb-2">
Nome da Categoria *
</label>
<input
type="text"
value={ticket.name}
onChange={(e) => {
const newCategories = [...eventFormData.ticketCategories];
newCategories[index].name = e.target.value;
setEventFormData(prev => ({ ...prev, ticketCategories: newCategories }));
}}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300"
placeholder="Ex: VIP, Premium, Standard"
maxLength={50}
/>
</div>
<div className="grid grid-cols-2 gap-4">
<div>
<label className="block text-sm font-medium text-white mb-2">
Preço (R$) *
</label>
<input
type="number"
value={ticket.price}
onChange={(e) => {
const newCategories = [...eventFormData.ticketCategories];
newCategories[index].price = e.target.value;
setEventFormData(prev => ({ ...prev, ticketCategories: newCategories }));
}}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300"
placeholder="0"
min="0"
step="0.01"
/>
</div>
<div>
<label className="block text-sm font-medium text-white mb-2">
Quantidade *
</label>
<input
type="number"
value={ticket.quantity}
onChange={(e) => {
const newCategories = [...eventFormData.ticketCategories];
newCategories[index].quantity = e.target.value;
setEventFormData(prev => ({ ...prev, ticketCategories: newCategories }));
}}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300"
placeholder="0"
min="1"
/>
</div>
</div>
</div>
<div>
<label className="block text-sm font-medium text-white mb-2">
Descrição da Categoria
</label>
<textarea
value={ticket.description}
onChange={(e) => {
const newCategories = [...eventFormData.ticketCategories];
newCategories[index].description = e.target.value;
setEventFormData(prev => ({ ...prev, ticketCategories: newCategories }));
}}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300 resize-none"
placeholder="Descreva os benefícios desta categoria..."
rows={3}
maxLength={200}
/>
</div>
</div>
))}
</div>
<Button
onClick={() => {
const newId = Math.max(...eventFormData.ticketCategories.map(t => t.id)) + 1;
setEventFormData(prev => ({
...prev,
ticketCategories: [...prev.ticketCategories, { id: newId, name: '', price: '', quantity: '', description: '' }]
}));
}}
className="!rounded-button whitespace-nowrap bg-yellow-500/20 border border-yellow-500/40 text-yellow-500 hover:bg-yellow-500/30 py-3 transition-all duration-300 cursor-pointer flex items-center"
>
<i className="fas fa-plus mr-2"></i>
Adicionar Categoria
</Button>
</div>
)}
{/* Etapa 4 - Lotes de Venda */}
{eventFormStep === 4 && (
<div className="space-y-6">
<h3 className="text-2xl font-serif text-yellow-500 mb-6">Lotes de Venda</h3>
<div className="space-y-6">
{eventFormData.salesBatches.map((batch, index) => (
<div key={batch.id} className="bg-black/40 border border-yellow-500/20 rounded-xl p-6">
<div className="flex items-center justify-between mb-4">
<h4 className="text-lg font-semibold text-white flex items-center">
<i className="fas fa-tags text-yellow-500 mr-3"></i>
{batch.name}
</h4>
<div className="flex items-center space-x-3">
<label className="flex items-center cursor-pointer">
<input
type="checkbox"
checked={batch.active}
onChange={(e) => {
const newBatches = [...eventFormData.salesBatches];
newBatches[index].active = e.target.checked;
setEventFormData(prev => ({ ...prev, salesBatches: newBatches }));
}}
className="mr-2 accent-yellow-500"
/>
<span className="text-sm text-white">Ativo</span>
</label>
{eventFormData.salesBatches.length > 1 && (
<button
onClick={() => {
const newBatches = eventFormData.salesBatches.filter((_, i) => i !== index);
setEventFormData(prev => ({ ...prev, salesBatches: newBatches }));
}}
className="text-red-400 hover:text-red-300 transition-colors cursor-pointer"
>
<i className="fas fa-trash"></i>
</button>
)}
</div>
</div>
<div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
<div>
<label className="block text-sm font-medium text-white mb-2">
Nome do Lote *
</label>
<input
type="text"
value={batch.name}
onChange={(e) => {
const newBatches = [...eventFormData.salesBatches];
newBatches[index].name = e.target.value;
setEventFormData(prev => ({ ...prev, salesBatches: newBatches }));
}}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300"
placeholder="Ex: Primeiro Lote"
maxLength={50}
/>
</div>
<div>
<label className="block text-sm font-medium text-white mb-2">
Desconto (%)
</label>
<input
type="number"
value={batch.discount}
onChange={(e) => {
const newBatches = [...eventFormData.salesBatches];
newBatches[index].discount = parseInt(e.target.value) || 0;
setEventFormData(prev => ({ ...prev, salesBatches: newBatches }));
}}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300"
placeholder="0"
min="0"
max="100"
/>
</div>
<div className="grid grid-cols-2 gap-4">
<div>
<label className="block text-sm font-medium text-white mb-2">
Data Início
</label>
<input
type="date"
value={batch.startDate}
onChange={(e) => {
const newBatches = [...eventFormData.salesBatches];
newBatches[index].startDate = e.target.value;
setEventFormData(prev => ({ ...prev, salesBatches: newBatches }));
}}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300 cursor-pointer"
/>
</div>
<div>
<label className="block text-sm font-medium text-white mb-2">
Data Fim
</label>
<input
type="date"
value={batch.endDate}
onChange={(e) => {
const newBatches = [...eventFormData.salesBatches];
newBatches[index].endDate = e.target.value;
setEventFormData(prev => ({ ...prev, salesBatches: newBatches }));
}}
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:border-yellow-500 focus:ring-yellow-500/20 transition-all duration-300 cursor-pointer"
/>
</div>
</div>
</div>
</div>
))}
</div>
<Button
onClick={() => {
const newId = Math.max(...eventFormData.salesBatches.map(b => b.id)) + 1;
const batchNumber = eventFormData.salesBatches.length + 1;
const batchNames = ['Primeiro Lote', 'Segundo Lote', 'Terceiro Lote', 'Quarto Lote', 'Último Lote'];
const batchName = batchNames[batchNumber - 1] || `Lote ${batchNumber}`;
setEventFormData(prev => ({
...prev,
salesBatches: [...prev.salesBatches, {
id: newId,
name: batchName,
discount: 0,
startDate: '',
endDate: '',
active: true
}]
}));
}}
className="!rounded-button whitespace-nowrap bg-yellow-500/20 border border-yellow-500/40 text-yellow-500 hover:bg-yellow-500/30 py-3 transition-all duration-300 cursor-pointer flex items-center"
>
<i className="fas fa-plus mr-2"></i>
Adicionar Lote
</Button>
</div>
)}
{/* Navigation Buttons */}
<div className="flex items-center justify-between pt-8 border-t border-yellow-500/20">
<div className="flex items-center space-x-4">
{eventFormStep > 1 && (
<Button
onClick={() => setEventFormStep(prev => prev - 1)}
className="!rounded-button whitespace-nowrap bg-transparent border border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10 py-3 transition-all duration-300 cursor-pointer flex items-center px-6"
>
<i className="fas fa-chevron-left mr-2"></i>
Voltar
</Button>
)}
{/* Status Badge */}
<div className="flex items-center space-x-2">
<div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
<span className="text-yellow-500 font-semibold">Status: {eventFormData.status}</span>
</div>
</div>
<div className="flex items-center space-x-4">
{/* Save Draft */}
<Button
onClick={() => {
// Save as draft logic here
alert('Rascunho salvo com sucesso!');
}}
className="!rounded-button whitespace-nowrap bg-transparent border border-gray-500/30 text-gray-400 hover:bg-gray-500/10 py-3 transition-all duration-300 cursor-pointer flex items-center px-6"
>
<i className="fas fa-save mr-2"></i>
Salvar Rascunho
</Button>
{eventFormStep < 4 ? (
<Button
onClick={() => setEventFormStep(prev => prev + 1)}
className="!rounded-button whitespace-nowrap bg-yellow-500 text-black hover:bg-yellow-600 py-3 transition-all duration-300 cursor-pointer flex items-center px-8"
>
Próximo
<i className="fas fa-chevron-right ml-2"></i>
</Button>
) : (
<Button
onClick={() => {
// Validation and publish logic here
setEventFormData(prev => ({ ...prev, status: 'PUBLICADO' }));
alert('Evento publicado com sucesso!');
setCurrentPage('managerDashboard');
}}
className="!rounded-button whitespace-nowrap bg-green-500 text-white hover:bg-green-600 py-3 transition-all duration-300 cursor-pointer flex items-center px-8"
>
<i className="fas fa-rocket mr-2"></i>
Publicar Evento
</Button>
)}
</div>
</div>
</div>
{/* Event Preview Card */}
{eventFormData.name && (
<div className="mt-8 bg-black/40 border border-yellow-500/20 rounded-2xl p-6">
<h3 className="text-lg font-semibold text-yellow-500 mb-4 flex items-center">
<i className="fas fa-eye mr-2"></i>
Pré-visualização do Evento
</h3>
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
<div>
<h4 className="text-xl font-semibold text-white mb-2">{eventFormData.name}</h4>
<div className="space-y-2 text-sm text-gray-300">
{eventFormData.category && (
<div className="flex items-center">
<i className="fas fa-tag text-yellow-500 mr-2 w-4"></i>
{eventFormData.category}
</div>
)}
{eventFormData.date && (
<div className="flex items-center">
<i className="fas fa-calendar-alt text-yellow-500 mr-2 w-4"></i>
{new Date(eventFormData.date).toLocaleDateString('pt-BR')}
</div>
)}
{eventFormData.venue && (
<div className="flex items-center">
<i className="fas fa-map-marker-alt text-yellow-500 mr-2 w-4"></i>
{eventFormData.venue}, {eventFormData.city}
</div>
)}
{eventFormData.capacity && (
<div className="flex items-center">
<i className="fas fa-users text-yellow-500 mr-2 w-4"></i>
Capacidade: {eventFormData.capacity} pessoas
</div>
)}
</div>
</div>
<div>
{eventFormData.ticketCategories.length > 0 && eventFormData.ticketCategories[0].name && (
<div>
<h5 className="text-white font-semibold mb-2">Ingressos</h5>
<div className="space-y-1">
{eventFormData.ticketCategories.filter(t => t.name).map((ticket, index) => (
<div key={index} className="flex justify-between text-sm">
<span className="text-gray-300">{ticket.name}</span>
{ticket.price && <span className="text-yellow-500">R$ {ticket.price}</span>}
</div>
))}
</div>
</div>
)}
</div>
</div>
</div>
)}
</div>
</main>
</div>
);
}
if (currentPage === 'register') {
return (
<div className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-12">
{/* Background Pattern */}
<div className="absolute inset-0 opacity-10">
<div className="absolute inset-0" style={{
backgroundImage: 'radial-gradient(circle at 25% 25%, #fbbf24 0%, transparent 50%), radial-gradient(circle at 75% 75%, #fbbf24 0%, transparent 50%)',
backgroundSize: '400px 400px'
}}></div>
</div>
<div className="relative z-10 w-full max-w-md">
{/* Header */}
<div className="text-center mb-8">
<div className="text-3xl font-serif text-yellow-500 font-bold mb-2">
EventsPremium
</div>
<h1 className="text-2xl font-semibold text-white mb-2">Criar Conta</h1>
<p className="text-gray-400">Junte-se à nossa comunidade premium</p>
</div>
{/* Registration Form */}
<div className="bg-black/80 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-8 shadow-2xl shadow-yellow-500/10">
{showSuccessMessage ? (
<div className="text-center py-8">
<div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
<i className="fas fa-check text-green-500 text-2xl"></i>
</div>
<h3 className="text-xl font-semibold text-white mb-2">Cadastro Realizado!</h3>
<p className="text-gray-400 mb-4">
Enviamos um link de verificação para seu e-mail. Verifique sua caixa de entrada para ativar sua conta.
</p>
<div className="text-sm text-yellow-500">
Redirecionando em alguns segundos...
</div>
</div>
) : (
<form onSubmit={handleSubmitRegistration} className="space-y-6">
{/* Nome Completo */}
<div>
<label htmlFor="name" className="block text-sm font-medium text-white mb-2">
Nome Completo *
</label>
<div className="relative">
<input
type="text"
id="name"
value={formData.name}
onChange={(e) => handleInputChange('name', e.target.value)}
className={`w-full bg-black/60 border rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 ${
formErrors.name
? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
: 'border-yellow-500/30 focus:border-yellow-500 focus:ring-yellow-500/20'
}`}
placeholder="Digite seu nome completo"
maxLength={100}
/>
<i className="fas fa-user absolute right-4 top-1/2 transform -translate-y-1/2 text-yellow-500/60 text-sm"></i>
</div>
{formErrors.name && (
<p className="text-red-400 text-sm mt-1 flex items-center">
<i className="fas fa-exclamation-circle mr-1"></i>
{formErrors.name}
</p>
)}
</div>
{/* E-mail */}
<div>
<label htmlFor="email" className="block text-sm font-medium text-white mb-2">
E-mail *
</label>
<div className="relative">
<input
type="email"
id="email"
value={formData.email}
onChange={(e) => handleInputChange('email', e.target.value)}
className={`w-full bg-black/60 border rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 ${
formErrors.email
? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
: 'border-yellow-500/30 focus:border-yellow-500 focus:ring-yellow-500/20'
}`}
placeholder="seu@email.com"
maxLength={100}
/>
<i className="fas fa-envelope absolute right-4 top-1/2 transform -translate-y-1/2 text-yellow-500/60 text-sm"></i>
</div>
{formErrors.email && (
<p className="text-red-400 text-sm mt-1 flex items-center">
<i className="fas fa-exclamation-circle mr-1"></i>
{formErrors.email}
</p>
)}
</div>
{/* CPF */}
<div>
<label htmlFor="cpf" className="block text-sm font-medium text-white mb-2">
CPF *
</label>
<div className="relative">
<input
type="text"
id="cpf"
value={formData.cpf}
onChange={(e) => handleInputChange('cpf', e.target.value)}
className={`w-full bg-black/60 border rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 ${
formErrors.cpf
? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
: 'border-yellow-500/30 focus:border-yellow-500 focus:ring-yellow-500/20'
}`}
placeholder="000.000.000-00"
maxLength={14}
/>
<i className="fas fa-id-card absolute right-4 top-1/2 transform -translate-y-1/2 text-yellow-500/60 text-sm"></i>
</div>
{formErrors.cpf && (
<p className="text-red-400 text-sm mt-1 flex items-center">
<i className="fas fa-exclamation-circle mr-1"></i>
{formErrors.cpf}
</p>
)}
</div>
{/* Senha */}
<div>
<label htmlFor="password" className="block text-sm font-medium text-white mb-2">
Senha *
</label>
<div className="relative">
<input
type="password"
id="password"
value={formData.password}
onChange={(e) => handleInputChange('password', e.target.value)}
className={`w-full bg-black/60 border rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 ${
formErrors.password
? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
: 'border-yellow-500/30 focus:border-yellow-500 focus:ring-yellow-500/20'
}`}
placeholder="Mínimo 6 caracteres"
maxLength={50}
/>
<i className="fas fa-lock absolute right-4 top-1/2 transform -translate-y-1/2 text-yellow-500/60 text-sm"></i>
</div>
{formErrors.password && (
<p className="text-red-400 text-sm mt-1 flex items-center">
<i className="fas fa-exclamation-circle mr-1"></i>
{formErrors.password}
</p>
)}
</div>
{/* Confirmar Senha */}
<div>
<label htmlFor="confirmPassword" className="block text-sm font-medium text-white mb-2">
Confirmar Senha *
</label>
<div className="relative">
<input
type="password"
id="confirmPassword"
value={formData.confirmPassword}
onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
className={`w-full bg-black/60 border rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 ${
formErrors.confirmPassword
? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
: 'border-yellow-500/30 focus:border-yellow-500 focus:ring-yellow-500/20'
}`}
placeholder="Repita sua senha"
maxLength={50}
/>
<i className="fas fa-lock absolute right-4 top-1/2 transform -translate-y-1/2 text-yellow-500/60 text-sm"></i>
</div>
{formErrors.confirmPassword && (
<p className="text-red-400 text-sm mt-1 flex items-center">
<i className="fas fa-exclamation-circle mr-1"></i>
{formErrors.confirmPassword}
</p>
)}
</div>
{/* Termos e Condições */}
<div className="flex items-start space-x-3">
<input
type="checkbox"
id="terms"
required
className="mt-1 accent-yellow-500"
/>
<label htmlFor="terms" className="text-sm text-gray-300">
Li e aceito os{' '}
<a href="#" className="text-yellow-500 hover:text-yellow-400 underline">
Termos de Uso
</a>{' '}
e{' '}
<a href="#" className="text-yellow-500 hover:text-yellow-400 underline">
Política de Privacidade
</a>
</label>
</div>
{/* Botões */}
<div className="space-y-4">
<Button
type="submit"
disabled={isLoading}
className="!rounded-button whitespace-nowrap w-full bg-yellow-500 text-black hover:bg-yellow-600 py-3 text-lg font-semibold transition-all duration-300 cursor-pointer hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
>
{isLoading ? (
<div className="flex items-center justify-center">
<div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin mr-2"></div>
Criando conta...
</div>
) : (
'Criar Conta'
)}
</Button>
<Button
type="button"
onClick={() => setCurrentPage('home')}
className="!rounded-button whitespace-nowrap w-full bg-transparent border border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10 py-3 text-lg font-semibold transition-all duration-300 cursor-pointer"
>
Voltar
</Button>
</div>
{/* Login Link */}
<div className="text-center pt-4 border-t border-yellow-500/20">
<p className="text-gray-400">
Já tem uma conta?{' '}
<button
type="button"
onClick={() => setCurrentPage('login')}
className="text-yellow-500 hover:text-yellow-400 font-semibold transition-colors cursor-pointer"
>
Fazer Login
</button>
</p>
</div>
</form>
)}
</div>
{/* Security Info */}
<div className="mt-6 p-4 bg-black/40 rounded-xl border border-yellow-500/20">
<div className="flex items-center text-yellow-500 mb-2">
<i className="fas fa-shield-alt mr-2"></i>
<span className="text-sm font-semibold">Seus dados estão seguros</span>
</div>
<p className="text-gray-400 text-xs leading-relaxed">
Utilizamos criptografia de ponta e nunca compartilhamos suas informações pessoais.
Sua conta será ativada após a verificação do e-mail.
</p>
</div>
</div>
</div>
);
}
if (currentPage === 'eventDetails' && selectedEvent) {
return (
<div className="min-h-screen bg-black text-white overflow-x-hidden">
{/* Header Premium */}
<header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-yellow-500/20">
<div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
<div className="text-2xl font-serif text-yellow-500 font-bold">
EventsPremium
</div>
<nav className="hidden md:flex items-center space-x-8">
<button onClick={() => setCurrentPage('home')} className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer">Home</button>
<a href="#eventos" className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer">Eventos</a>
<a href="#categorias" className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer">Categorias</a>
<a href="#contato" className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer">Contato</a>
</nav>
<Button onClick={() => setCurrentPage('home')} className="!rounded-button whitespace-nowrap border border-yellow-500 bg-transparent text-yellow-500 hover:bg-yellow-500 hover:text-black transition-all duration-300 cursor-pointer">
Voltar
</Button>
</div>
</header>
{/* Hero Section do Evento */}
<section className="pt-20 pb-0">
<div className="relative h-[600px] overflow-hidden">
<img
src={selectedEvent.image}
alt={selectedEvent.title}
className="w-full h-full object-cover object-top"
/>
<div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40"></div>
<div className="absolute inset-0 flex items-center">
<div className="max-w-7xl mx-auto px-6 w-full">
<div className="max-w-3xl">
<div className="inline-block bg-yellow-500 text-black px-4 py-2 rounded-full text-sm font-semibold mb-4">
{selectedEvent.category}
</div>
<h1 className="text-6xl font-serif text-white mb-6 leading-tight">
{selectedEvent.title}
</h1>
<p className="text-xl text-gray-200 mb-8 leading-relaxed">
{selectedEvent.description}
</p>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
<div className="flex items-center">
<i className="fas fa-calendar-alt text-yellow-500 text-2xl mr-4"></i>
<div>
<div className="text-sm text-gray-400">Data</div>
<div className="text-lg font-semibold text-white">{selectedEvent.date}</div>
</div>
</div>
<div className="flex items-center">
<i className="fas fa-clock text-yellow-500 text-2xl mr-4"></i>
<div>
<div className="text-sm text-gray-400">Horário</div>
<div className="text-lg font-semibold text-white">{selectedEvent.time}</div>
</div>
</div>
<div className="flex items-center">
<i className="fas fa-map-marker-alt text-yellow-500 text-2xl mr-4"></i>
<div>
<div className="text-sm text-gray-400">Local</div>
<div className="text-lg font-semibold text-white">{selectedEvent.location}</div>
</div>
</div>
</div>
<div className="flex items-center space-x-6">
<span className="text-4xl font-bold text-yellow-500">
A partir de {selectedEvent.price}
</span>
<Button className="!rounded-button whitespace-nowrap bg-yellow-500 text-black hover:bg-yellow-600 px-8 py-3 text-lg font-semibold transition-all duration-300 cursor-pointer hover:scale-105">
Comprar Ingressos
</Button>
</div>
</div>
</div>
</div>
</div>
</section>
<div className="w-full h-px bg-yellow-500"></div>
{/* Informações do Evento */}
<section className="py-20 px-6">
<div className="max-w-7xl mx-auto">
<div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
{/* Conteúdo Principal */}
<div className="lg:col-span-2 space-y-12">
{/* Sobre o Evento */}
<div>
<h2 className="text-3xl font-serif text-yellow-500 mb-6">Sobre o Evento</h2>
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-8">
<p className="text-gray-300 text-lg leading-relaxed mb-6">
{selectedEvent.description}
</p>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="space-y-4">
<div className="flex items-center">
<i className="fas fa-users text-yellow-500 mr-3"></i>
<span className="text-white">Capacidade: {selectedEvent.capacity} pessoas</span>
</div>
<div className="flex items-center">
<i className="fas fa-clock text-yellow-500 mr-3"></i>
<span className="text-white">Duração: {selectedEvent.duration}</span>
</div>
<div className="flex items-center">
<i className="fas fa-user-check text-yellow-500 mr-3"></i>
<span className="text-white">Classificação: {selectedEvent.ageRating}</span>
</div>
</div>
<div className="space-y-4">
<div className="flex items-center">
<i className="fas fa-user-tie text-yellow-500 mr-3"></i>
<span className="text-white">Organizador: {selectedEvent.organizer}</span>
</div>
</div>
</div>
</div>
</div>
{/* Destaques */}
<div>
<h3 className="text-2xl font-serif text-yellow-500 mb-6">Destaques do Evento</h3>
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-8">
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{selectedEvent.highlights.map((highlight: string, index: number) => (
<div key={index} className="flex items-center">
<div className="w-3 h-3 bg-yellow-500 rounded-full mr-4"></div>
<span className="text-white">{highlight}</span>
</div>
))}
</div>
</div>
</div>
{/* Localização */}
<div>
<h3 className="text-2xl font-serif text-yellow-500 mb-6">Localização</h3>
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-8">
<div className="flex items-start space-x-4 mb-6">
<i className="fas fa-map-marker-alt text-yellow-500 text-xl mt-1"></i>
<div>
<h4 className="text-white font-semibold text-lg mb-2">{selectedEvent.location}</h4>
<p className="text-gray-300">{selectedEvent.address}</p>
</div>
</div>
<div className="bg-black/40 rounded-xl h-64 flex items-center justify-center">
<div className="text-center">
<i className="fas fa-map text-yellow-500 text-4xl mb-4"></i>
<p className="text-gray-400">Mapa interativo em breve</p>
</div>
</div>
</div>
</div>
</div>
{/* Sidebar - Compra de Ingressos */}
<div className="lg:col-span-1">
<div className="sticky top-24">
<div className="bg-black/80 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-8">
<h3 className="text-2xl font-serif text-yellow-500 mb-6">Selecionar Ingressos</h3>
<div className="space-y-6">
{selectedEvent.ticketTypes.map((ticket: any) => (
<div key={ticket.id} className="bg-black/60 border border-yellow-500/20 rounded-xl p-6">
<div className="flex justify-between items-start mb-4">
<div>
<h4 className="text-white font-semibold text-lg">{ticket.name}</h4>
<p className="text-gray-400 text-sm mt-1">{ticket.description}</p>
</div>
<div className="text-right">
<div className="text-2xl font-bold text-yellow-500">R$ {ticket.price}</div>
<div className="text-sm text-gray-400">{ticket.available} disponíveis</div>
</div>
</div>
<div className="flex items-center justify-between">
<span className="text-white">Quantidade:</span>
<div className="flex items-center space-x-3">
<button
onClick={() => handleTicketChange(ticket.id.toString(), (selectedTickets[ticket.id.toString()] || 0) - 1)}
className="w-8 h-8 bg-yellow-500/20 border border-yellow-500/40 rounded-full flex items-center justify-center text-yellow-500 hover:bg-yellow-500/30 transition-all duration-300 cursor-pointer"
>
<i className="fas fa-minus text-xs"></i>
</button>
<span className="text-white font-semibold w-8 text-center">
{selectedTickets[ticket.id.toString()] || 0}
</span>
<button
onClick={() => handleTicketChange(ticket.id.toString(), (selectedTickets[ticket.id.toString()] || 0) + 1)}
className="w-8 h-8 bg-yellow-500/20 border border-yellow-500/40 rounded-full flex items-center justify-center text-yellow-500 hover:bg-yellow-500/30 transition-all duration-300 cursor-pointer"
>
<i className="fas fa-plus text-xs"></i>
</button>
</div>
</div>
</div>
))}
</div>
{getTotalTickets() > 0 && (
<>
<div className="border-t border-yellow-500/20 pt-6 mt-6">
<div className="flex justify-between items-center mb-2">
<span className="text-white">Total de Ingressos:</span>
<span className="text-white font-semibold">{getTotalTickets()}</span>
</div>
<div className="flex justify-between items-center mb-6">
<span className="text-white text-lg">Total a Pagar:</span>
<span className="text-yellow-500 text-2xl font-bold">R$ {getTotalPrice()}</span>
</div>
</div>
<Button className="!rounded-button whitespace-nowrap w-full bg-yellow-500 text-black hover:bg-yellow-600 py-4 text-lg font-semibold transition-all duration-300 cursor-pointer hover:scale-105">
Finalizar Compra
</Button>
</>
)}
<div className="mt-6 p-4 bg-black/40 rounded-xl">
<div className="flex items-center text-yellow-500 mb-2">
<i className="fas fa-shield-alt mr-2"></i>
<span className="text-sm font-semibold">Compra Segura</span>
</div>
<p className="text-gray-400 text-xs">
Seus dados estão protegidos e a compra é 100% segura.
</p>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
<div className="w-full h-px bg-yellow-500"></div>
{/* Eventos Relacionados */}
<section className="py-20 px-6">
<div className="max-w-7xl mx-auto">
<div className="text-center mb-16">
<h2 className="text-4xl font-serif text-yellow-500 mb-4">Eventos Relacionados</h2>
<div className="w-24 h-px bg-yellow-500 mx-auto"></div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
{eventSlides
.filter(event => event.category === selectedEvent.category && event.id !== selectedEvent.id)
.slice(0, 4)
.map((event) => (
<Card
key={event.id}
className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl overflow-hidden hover:border-yellow-500/60 hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-300 cursor-pointer hover:scale-105 group"
onClick={() => handleEventClick(event)}
>
<div className="relative overflow-hidden">
<img
src={event.image}
alt={event.title}
className="w-full h-48 object-cover object-top group-hover:scale-110 transition-transform duration-500"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
<div className="absolute top-4 left-4">
<span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-semibold">
{event.category}
</span>
</div>
</div>
<div className="p-6">
<h3 className="text-lg font-semibold text-white mb-3 line-clamp-2 group-hover:text-yellow-500 transition-colors duration-300">
{event.title}
</h3>
<div className="space-y-2 mb-4">
<div className="flex items-center text-gray-300 text-sm">
<i className="fas fa-calendar-alt text-yellow-500 mr-3 w-4"></i>
{event.date}
</div>
<div className="flex items-center text-gray-300 text-sm">
<i className="fas fa-map-marker-alt text-yellow-500 mr-3 w-4"></i>
{event.location}
</div>
</div>
<div className="flex items-center justify-between pt-4 border-t border-yellow-500/20">
<span className="text-xl font-bold text-yellow-500">
{event.price}
</span>
<Button
className="!rounded-button whitespace-nowrap bg-yellow-500 text-black hover:bg-yellow-600 transition-all duration-300 cursor-pointer px-4 text-sm"
>
Ver Evento
</Button>
</div>
</div>
</Card>
))}
</div>
</div>
</section>
{/* Footer Premium */}
<footer className="bg-black border-t border-yellow-500/20 py-16 px-6">
<div className="max-w-7xl mx-auto">
<div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
<div>
<div className="text-2xl font-serif text-yellow-500 font-bold mb-4">
EventsPremium
</div>
<p className="text-gray-400 leading-relaxed">
A plataforma premium para eventos exclusivos e experiências inesquecíveis.
</p>
</div>
<div>
<h4 className="text-white font-semibold mb-4">Links Úteis</h4>
<ul className="space-y-2">
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">Sobre Nós</a></li>
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">Como Funciona</a></li>
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">Termos de Uso</a></li>
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">Privacidade</a></li>
</ul>
</div>
<div>
<h4 className="text-white font-semibold mb-4">Suporte</h4>
<ul className="space-y-2">
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">Central de Ajuda</a></li>
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">Contato</a></li>
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">FAQ</a></li>
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">Feedback</a></li>
</ul>
</div>
<div>
<h4 className="text-white font-semibold mb-4">Redes Sociais</h4>
<div className="flex space-x-4">
<a href="#" className="text-yellow-500 hover:text-yellow-600 transition-colors cursor-pointer">
<i className="fab fa-instagram text-2xl"></i>
</a>
<a href="#" className="text-yellow-500 hover:text-yellow-600 transition-colors cursor-pointer">
<i className="fab fa-facebook text-2xl"></i>
</a>
<a href="#" className="text-yellow-500 hover:text-yellow-600 transition-colors cursor-pointer">
<i className="fab fa-twitter text-2xl"></i>
</a>
<a href="#" className="text-yellow-500 hover:text-yellow-600 transition-colors cursor-pointer">
<i className="fab fa-linkedin text-2xl"></i>
</a>
</div>
</div>
</div>
<div className="border-t border-yellow-500/20 pt-8 text-center">
<p className="text-gray-400">
© 2025 EventsPremium. Todos os direitos reservados.
</p>
</div>
</div>
</footer>
</div>
);
}
return (
<div className="min-h-screen bg-black text-white overflow-x-hidden">
{/* Header Premium */}
<header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-yellow-500/20">
<div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
<div className="text-2xl font-serif text-yellow-500 font-bold">
EventsPremium
</div>
<nav className="hidden md:flex items-center space-x-8">
<a href="#home" className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer">Home</a>
<a href="#eventos" className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer">Eventos</a>
<a href="#categorias" className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer">Categorias</a>
<a href="#contato" className="text-white hover:text-yellow-500 transition-colors duration-300 cursor-pointer">Contato</a>
</nav>
<div className="flex items-center space-x-3">
<Button
onClick={() => setCurrentPage('login')}
className="!rounded-button whitespace-nowrap bg-transparent text-yellow-500 hover:bg-yellow-500/10 transition-all duration-300 cursor-pointer px-4"
>
Login
</Button>
<Button
onClick={() => setCurrentPage('register')}
className="!rounded-button whitespace-nowrap border border-yellow-500 bg-transparent text-yellow-500 hover:bg-yellow-500 hover:text-black transition-all duration-300 cursor-pointer px-4"
>
Cadastro
</Button>
<Button
onClick={() => setCurrentPage('managerLogin')}
className="!rounded-button whitespace-nowrap bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 cursor-pointer px-4 flex items-center"
>
<i className="fas fa-crown mr-2"></i>
Gestor PRO
</Button>
</div>
</div>
</header>
{/* Event Banner Carousel - 7 slides visible */}
<section id="home" className="pt-20 pb-8 px-6">
<div className="max-w-7xl mx-auto">
<div className="relative h-[500px] overflow-hidden">
<div className="flex items-center justify-center h-full">
{eventSlides.map((slide, index) => {
let position = (index - currentSlide + eventSlides.length) % eventSlides.length;
if (position > eventSlides.length / 2) position -= eventSlides.length;
const getTransform = (pos: number) => {
if (pos === 0) return 'translateX(-50%) scale(1)';
if (pos === -1) return 'translateX(calc(-50% - 18rem)) scale(0.85)';
if (pos === 1) return 'translateX(calc(-50% + 18rem)) scale(0.85)';
if (pos === -2) return 'translateX(calc(-50% - 35rem)) scale(0.7)';
if (pos === 2) return 'translateX(calc(-50% + 35rem)) scale(0.7)';
if (pos === -3) return 'translateX(calc(-50% - 50rem)) scale(0.6)';
if (pos === 3) return 'translateX(calc(-50% + 50rem)) scale(0.6)';
return 'translateX(-50%) scale(0.5)';
};
const getOpacity = (pos: number) => {
if (pos === 0) return 1;
if (Math.abs(pos) === 1) return 0.9;
if (Math.abs(pos) === 2) return 0.7;
if (Math.abs(pos) === 3) return 0.5;
return 0.3;
};
const getZIndex = (pos: number) => {
return 50 - Math.abs(pos);
};
return (
<div
key={slide.id}
className="absolute transition-all duration-1000 ease-in-out"
style={{
left: '50%',
transform: getTransform(position),
opacity: getOpacity(position),
zIndex: getZIndex(position)
}}
>
<div className="relative w-[750px] h-[450px] bg-black rounded-2xl overflow-hidden shadow-2xl shadow-yellow-500/20 cursor-pointer" onClick={() => handleEventClick(slide)}>
<img
src={slide.image}
alt={slide.title}
className="w-full h-full object-cover object-top"
/>
<div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
<div className="absolute inset-0 flex items-center">
<div className="px-12 py-8 max-w-2xl">
<div className="inline-block bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-semibold mb-3">
{slide.category}
</div>
<h2 className="text-4xl font-serif text-white mb-3 leading-tight">
{slide.title}
</h2>
<p className="text-lg text-gray-200 mb-4 font-light">
{slide.description}
</p>
<div className="flex items-center space-x-6 mb-6">
<div className="flex items-center text-yellow-500">
<i className="fas fa-calendar-alt mr-2"></i>
<span className="text-white">{slide.date}</span>
</div>
<div className="flex items-center text-yellow-500">
<i className="fas fa-map-marker-alt mr-2"></i>
<span className="text-white">{slide.location}</span>
</div>
</div>
<div className="flex items-center space-x-4">
<span className="text-2xl font-bold text-yellow-500">
{slide.price}
</span>
<Button
className="!rounded-button whitespace-nowrap bg-yellow-500 text-black hover:bg-yellow-600 px-6 py-3 font-semibold transition-all duration-300 cursor-pointer hover:scale-105"
onClick={() => handleEventClick(slide)}
>
Ver Evento
</Button>
</div>
</div>
</div>
</div>
</div>
);
})}
</div>
{/* Navigation Buttons - Always Visible */}
<button
onClick={() => setCurrentSlide((prev) => (prev - 1 + eventSlides.length) % eventSlides.length)}
className="absolute left-4 top-1/2 transform -translate-y-1/2 z-50 w-14 h-14 bg-black/80 border-2 border-yellow-500/60 rounded-full flex items-center justify-center text-yellow-500 hover:bg-yellow-500/20 hover:border-yellow-500 hover:scale-110 transition-all duration-300 cursor-pointer shadow-lg shadow-black/50"
>
<i className="fas fa-chevron-left text-lg"></i>
</button>
<button
onClick={() => setCurrentSlide((prev) => (prev + 1) % eventSlides.length)}
className="absolute right-4 top-1/2 transform -translate-y-1/2 z-50 w-14 h-14 bg-black/80 border-2 border-yellow-500/60 rounded-full flex items-center justify-center text-yellow-500 hover:bg-yellow-500/20 hover:border-yellow-500 hover:scale-110 transition-all duration-300 cursor-pointer shadow-lg shadow-black/50"
>
<i className="fas fa-chevron-right text-lg"></i>
</button>
{/* Pagination Indicators - Always Visible */}
<div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex space-x-3 bg-black/70 backdrop-blur-sm px-6 py-3 rounded-full border border-yellow-500/30">
{eventSlides.map((_, index) => (
<button
key={index}
onClick={() => setCurrentSlide(index)}
className={`w-4 h-4 rounded-full transition-all duration-300 cursor-pointer ${
currentSlide === index
? 'bg-yellow-500 scale-125 shadow-lg shadow-yellow-500/50'
: 'bg-yellow-500/40 hover:bg-yellow-500/70 hover:scale-110'
}`}
></button>
))}
</div>
</div>
</div>
</section>
{/* Lista de Eventos */}
<section id="eventos" className="py-20 px-6">
<div className="max-w-7xl mx-auto">
<div className="text-center mb-16">
<h2 className="text-5xl font-serif text-yellow-500 mb-4">Lista de Eventos</h2>
<div className="w-24 h-px bg-yellow-500 mx-auto"></div>
</div>
{/* Barra de Busca e Filtros */}
<div className="mb-12">
<div className="flex flex-col lg:flex-row gap-6 mb-8">
{/* Campo de Busca */}
<div className="flex-1">
<div className="relative">
<input
type="text"
placeholder="Buscar eventos..."
className="w-full bg-black/60 border border-yellow-500/30 rounded-xl px-6 py-4 text-white placeholder-gray-400 text-lg focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300"
/>
<i className="fas fa-search absolute right-6 top-1/2 transform -translate-y-1/2 text-yellow-500 text-xl"></i>
</div>
</div>
{/* Filtros Rápidos */}
<div className="flex flex-wrap gap-4">
<select className="bg-black/60 border border-yellow-500/30 rounded-xl px-6 py-4 text-white focus:border-yellow-500 focus:outline-none cursor-pointer">
<option value="">Todas as Categorias</option>
<option value="musica">Música</option>
<option value="negocios">Negócios</option>
<option value="arte">Arte</option>
<option value="gastronomia">Gastronomia</option>
<option value="tecnologia">Tecnologia</option>
</select>
<select className="bg-black/60 border border-yellow-500/30 rounded-xl px-6 py-4 text-white focus:border-yellow-500 focus:outline-none cursor-pointer">
<option value="">Todas as Cidades</option>
<option value="sao-paulo">São Paulo</option>
<option value="rio-janeiro">Rio de Janeiro</option>
<option value="belo-horizonte">Belo Horizonte</option>
<option value="brasilia">Brasília</option>
</select>
<select className="bg-black/60 border border-yellow-500/30 rounded-xl px-6 py-4 text-white focus:border-yellow-500 focus:outline-none cursor-pointer">
<option value="">Todas as Datas</option>
<option value="hoje">Hoje</option>
<option value="semana">Esta Semana</option>
<option value="mes">Este Mês</option>
<option value="proximo-mes">Próximo Mês</option>
</select>
</div>
</div>
{/* Filtros Laterais e Grid */}
<div className="flex flex-col lg:flex-row gap-8">
{/* Filtros Laterais */}
<div className="lg:w-80">
<div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 sticky top-24">
<h3 className="text-xl font-semibold text-white mb-6 flex items-center">
<i className="fas fa-filter text-yellow-500 mr-3"></i>
Filtros Avançados
</h3>
{/* Filtro por Preço */}
<div className="mb-6">
<h4 className="text-white font-medium mb-3">Faixa de Preço</h4>
<div className="space-y-3">
<label className="flex items-center cursor-pointer">
<input type="checkbox" className="mr-3 accent-yellow-500" />
<span className="text-gray-300">Gratuito</span>
</label>
<label className="flex items-center cursor-pointer">
<input type="checkbox" className="mr-3 accent-yellow-500" />
<span className="text-gray-300">Até R$ 100</span>
</label>
<label className="flex items-center cursor-pointer">
<input type="checkbox" className="mr-3 accent-yellow-500" />
<span className="text-gray-300">R$ 100 - R$ 300</span>
</label>
<label className="flex items-center cursor-pointer">
<input type="checkbox" className="mr-3 accent-yellow-500" />
<span className="text-gray-300">Acima de R$ 300</span>
</label>
</div>
</div>
{/* Filtro por Horário */}
<div className="mb-6">
<h4 className="text-white font-medium mb-3">Horário</h4>
<div className="space-y-3">
<label className="flex items-center cursor-pointer">
<input type="checkbox" className="mr-3 accent-yellow-500" />
<span className="text-gray-300">Manhã (06:00 - 12:00)</span>
</label>
<label className="flex items-center cursor-pointer">
<input type="checkbox" className="mr-3 accent-yellow-500" />
<span className="text-gray-300">Tarde (12:00 - 18:00)</span>
</label>
<label className="flex items-center cursor-pointer">
<input type="checkbox" className="mr-3 accent-yellow-500" />
<span className="text-gray-300">Noite (18:00 - 00:00)</span>
</label>
</div>
</div>
{/* Filtro por Status */}
<div className="mb-6">
<h4 className="text-white font-medium mb-3">Status</h4>
<div className="space-y-3">
<label className="flex items-center cursor-pointer">
<input type="checkbox" className="mr-3 accent-yellow-500" defaultChecked />
<span className="text-gray-300">Vendas Abertas</span>
</label>
<label className="flex items-center cursor-pointer">
<input type="checkbox" className="mr-3 accent-yellow-500" />
<span className="text-gray-300">Últimos Ingressos</span>
</label>
</div>
</div>
<Button className="!rounded-button whitespace-nowrap w-full bg-yellow-500 text-black hover:bg-yellow-600 transition-all duration-300 cursor-pointer">
Aplicar Filtros
</Button>
</div>
</div>
{/* Grid de Eventos - 3 Colunas */}
<div className="flex-1">
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
{eventSlides.slice(0, 12).map((event) => (
<Card
key={event.id}
className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl overflow-hidden hover:border-yellow-500/60 hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-300 cursor-pointer hover:scale-105 group"
onClick={() => handleEventClick(event)}
>
<div className="relative overflow-hidden">
<img
src={event.image}
alt={event.title}
className="w-full h-56 object-cover object-top group-hover:scale-110 transition-transform duration-500"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
<div className="absolute top-4 left-4">
<span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-semibold">
{event.category}
</span>
</div>
<div className="absolute top-4 right-4">
<button className="w-10 h-10 bg-black/60 border border-yellow-500/30 rounded-full flex items-center justify-center text-yellow-500 hover:bg-yellow-500 hover:text-black transition-all duration-300">
<i className="fas fa-heart"></i>
</button>
</div>
</div>
<div className="p-6">
<h3 className="text-xl font-semibold text-white mb-3 line-clamp-2 group-hover:text-yellow-500 transition-colors duration-300">
{event.title}
</h3>
<p className="text-gray-400 text-sm mb-4 line-clamp-2">
{event.description}
</p>
<div className="space-y-2 mb-4">
<div className="flex items-center text-gray-300 text-sm">
<i className="fas fa-calendar-alt text-yellow-500 mr-3 w-4"></i>
{event.date}
</div>
<div className="flex items-center text-gray-300 text-sm">
<i className="fas fa-map-marker-alt text-yellow-500 mr-3 w-4"></i>
{event.location}
</div>
<div className="flex items-center text-gray-300 text-sm">
<i className="fas fa-clock text-yellow-500 mr-3 w-4"></i>
{event.time || '20:00 - 23:00'}
</div>
</div>
<div className="flex items-center justify-between pt-4 border-t border-yellow-500/20">
<div className="flex flex-col">
<span className="text-sm text-gray-400">A partir de</span>
<span className="text-2xl font-bold text-yellow-500">
{event.price}
</span>
</div>
<Button
className="!rounded-button whitespace-nowrap bg-yellow-500 text-black hover:bg-yellow-600 transition-all duration-300 cursor-pointer px-6"
>
Ver Detalhes
</Button>
</div>
</div>
</Card>
))}
</div>
{/* Paginação */}
<div className="flex items-center justify-center mt-12 space-x-2">
<button className="w-12 h-12 bg-black/60 border border-yellow-500/30 rounded-xl flex items-center justify-center text-yellow-500 hover:bg-yellow-500/20 hover:border-yellow-500 transition-all duration-300 cursor-pointer">
<i className="fas fa-chevron-left"></i>
</button>
{[1, 2, 3, 4, 5].map((page) => (
<button
key={page}
className={`w-12 h-12 rounded-xl flex items-center justify-center font-semibold transition-all duration-300 cursor-pointer ${
page === 1
? 'bg-yellow-500 text-black'
: 'bg-black/60 border border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/20 hover:border-yellow-500'
}`}
>
{page}
</button>
))}
<button className="w-12 h-12 bg-black/60 border border-yellow-500/30 rounded-xl flex items-center justify-center text-yellow-500 hover:bg-yellow-500/20 hover:border-yellow-500 transition-all duration-300 cursor-pointer">
<i className="fas fa-chevron-right"></i>
</button>
</div>
{/* Informações de Resultados */}
<div className="text-center mt-8">
<p className="text-gray-400">
Mostrando <span className="text-yellow-500 font-semibold">1-12</span> de <span className="text-yellow-500 font-semibold">127</span> eventos
</p>
</div>
</div>
</div>
</div>
</section>
{/* Categorias */}
<section id="categorias" className="py-20 px-6 bg-black/50">
<div className="max-w-7xl mx-auto">
<div className="text-center mb-16">
<h2 className="text-5xl font-serif text-yellow-500 mb-4">Categorias</h2>
<div className="w-24 h-px bg-yellow-500 mx-auto"></div>
</div>
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
{categories.map((category) => (
<div
key={category.id}
className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 text-center hover:border-yellow-500/60 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 cursor-pointer hover:scale-105"
>
<div className="text-4xl text-yellow-500 mb-4">
<i className={category.icon}></i>
</div>
<h3 className="text-white font-semibold mb-2">{category.name}</h3>
<span className="text-gray-400 text-sm">{category.count} eventos</span>
</div>
))}
</div>
</div>
</section>
{/* CTA Section */}
<section className="py-20 px-6">
<div className="max-w-4xl mx-auto text-center">
<h2 className="text-5xl font-serif text-yellow-500 mb-6">Seja um Promotor</h2>
<p className="text-xl text-gray-300 mb-8 leading-relaxed">
Transforme suas ideias em eventos extraordinários. Junte-se à nossa plataforma premium
e crie experiências inesquecíveis para seu público.
</p>
<Button
className="!rounded-button whitespace-nowrap bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700 px-12 py-4 text-lg font-semibold transition-all duration-300 cursor-pointer hover:scale-105"
>
Começar Agora
</Button>
</div>
</section>
{/* Footer Premium */}
<footer className="bg-black border-t border-yellow-500/20 py-16 px-6">
<div className="max-w-7xl mx-auto">
<div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
<div>
<div className="text-2xl font-serif text-yellow-500 font-bold mb-4">
EventsPremium
</div>
<p className="text-gray-400 leading-relaxed">
A plataforma premium para eventos exclusivos e experiências inesquecíveis.
</p>
</div>
<div>
<h4 className="text-white font-semibold mb-4">Links Úteis</h4>
<ul className="space-y-2">
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">Sobre Nós</a></li>
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">Como Funciona</a></li>
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">Termos de Uso</a></li>
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">Privacidade</a></li>
</ul>
</div>
<div>
<h4 className="text-white font-semibold mb-4">Suporte</h4>
<ul className="space-y-2">
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">Central de Ajuda</a></li>
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">Contato</a></li>
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">FAQ</a></li>
<li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors cursor-pointer">Feedback</a></li>
</ul>
</div>
<div>
<h4 className="text-white font-semibold mb-4">Redes Sociais</h4>
<div className="flex space-x-4">
<a href="#" className="text-yellow-500 hover:text-yellow-600 transition-colors cursor-pointer">
<i className="fab fa-instagram text-2xl"></i>
</a>
<a href="#" className="text-yellow-500 hover:text-yellow-600 transition-colors cursor-pointer">
<i className="fab fa-facebook text-2xl"></i>
</a>
<a href="#" className="text-yellow-500 hover:text-yellow-600 transition-colors cursor-pointer">
<i className="fab fa-twitter text-2xl"></i>
</a>
<a href="#" className="text-yellow-500 hover:text-yellow-600 transition-colors cursor-pointer">
<i className="fab fa-linkedin text-2xl"></i>
</a>
</div>
</div>
</div>
<div className="border-t border-yellow-500/20 pt-8 text-center">
<p className="text-gray-400">
© 2025 EventsPremium. Todos os direitos reservados.
</p>
</div>
</div>
</footer>
</div>
);
};
export default Index;