import { data as medicines } from '$lib/index';
import { slugify } from '$lib/utils/slugify';

// Mock manufacturer details - in a real app, this would come from a database
const manufacturerDetails: { [key: string]: object } = {
	'Getz Pharma (Pvt) Ltd.': {
		fullName: 'Getz Pharma (Private) Limited',
		address: '123 Pharma Lane, Karachi, Pakistan',
		contact: '+92 21 12345678',
		registration: 'DRAP/12345'
	},
	'GSK': {
		fullName: 'GlaxoSmithKline Pakistan Limited',
		address: '456 Health Avenue, Lahore, Pakistan',
		contact: '+92 42 87654321',
		registration: 'DRAP/67890'
	}
	// Add more manufacturers as needed
};

export function load({ params }: { params: { slug: string } }) {
	const { slug } = params;

	const match = medicines.find((m): string | boolean =>  {
		const mn = String((m).manufacturer ?? '');
		return mn && slugify(mn) === slug;
	});

	if (!match) {
		return { manufacturer: null, medicines: [], updatedAt: new Date().toISOString() };
	}

	const manufacturerName = String((match).manufacturer ?? '');
	const details = manufacturerDetails[manufacturerName] || {
		fullName: manufacturerName,
		address: 'N/A',
		contact: 'N/A',
		registration: 'N/A'
	};

	const manufacturer = {
		name: manufacturerName,
		...details
	};

	const items = medicines
		.filter((m) => String((m).manufacturer ?? '') === manufacturerName)
		.map((m) => ({
			medicine_name: (m).medicine_name,
			brand_name: (m).brand_name,
			price: (m).price,
			availability: (m).availability,
			dosage_form: (m).dosage_form,
			strength: (m).strength,
			description: (m).description
		}));

	return { manufacturer, medicines: items, updatedAt: new Date().toISOString() };
}
