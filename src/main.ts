import './style.css'
import './common/FloatingSectionMenu/FloatingSectionMenu'
import './components/MovingWaves/MovingWaves'
import './components/LandingSection/LandingSection'
import './components/TicketsSection/TicketsSection'
import './components/ChurchSection/ChurchSection'
import './components/PlaceSection/PlaceSection'
import './components/GiftRegistrySection/GiftRegistrySection'
import { RecommendationSection } from './components/RecommendationSection/RecommendationSection'
import './components/DressCodeSection/DressCodeSection'
import './components/ItinerarySection/ItinerarySection'
import './components/ConfirmationSection/ConfirmationSection'
import './components/GoodbyeSection/GoodbyeSection'
import './common/SectionPolaroids/SectionPolaroids'
import './common/SectionDividers/SectionDividers'

fetch('/assets/recommendation/hotel.json').then(res => {
	return res.json();
}).then(recommendation => {
	document.querySelector<RecommendationSection>('#hotels')?.setConfig({
		recommendations: recommendation,
		title: 'Recomendación hotelera',
		subtitle: 'Hospedaje',
		footer: [
			'Recuerda que el check-in en los lugares de hospedaje es a partir de las 3:00 p.m.',
		]
	});
});

fetch('/assets/recommendation/makeup.json').then(res => {
	return res.json();
}).then(recommendation => {
	document.querySelector<RecommendationSection>('#makeup')?.setConfig({
		recommendations: recommendation,
		title: 'Recomendaciones de maquillaje',
		subtitle: 'Belleza',
	});
});

