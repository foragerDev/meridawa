import { data as medicines } from '$lib/index';

export function load({ params }: { params: { slug: string } }) {
	const { slug } = params;

	const variants = medicines
		.filter((m) => String((m as any).medicine_name ?? '').toLowerCase() === slug.toLowerCase())
		.map((m) => ({
			medicine_name: (m as any).medicine_name,
			brand_name: (m as any).brand_name,
			manufacturer: (m as any).manufacturer,
			price: (m as any).price,
			availability: (m as any).availability,
			dosage_form: (m as any).dosage_form,
			strength: (m as any).strength
		}));

	if (variants.length === 0) {
		return { name: decodeURIComponent(slug), variants: [], description: null, sideEffects: [] };
	}

	const name = variants[0].medicine_name;

	// Find a description from the source data for the generic medicine
	const medicineWithDescription = medicines.find(
		(m) =>
			String((m as any).medicine_name ?? '').toLowerCase() === slug.toLowerCase() &&
			(m as any).description
	);
	const description = medicineWithDescription ? (medicineWithDescription as any).description : null;

	// Mock side effects data, as it's not in our source data
	const sideEffects = [
		'Nausea or vomiting',
		'Drowsiness or dizziness',
		'Headache',
		'Upset stomach',
		'Dry mouth',
		'Skin rash or itching'
	];

	variants.sort((a, b) => (a.brand_name ?? '').localeCompare(b.brand_name ?? ''));

	return { name, description, sideEffects, variants };
}