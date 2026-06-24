import { data as medicines } from '$lib/index';
import { slugify } from '$lib/utils/slugify';

// Mock data for top searched medicines
const topSearched = [
	'Paracetamol',
	'Amoxicillin',
	'Ibuprofen',
	'Cetirizine',
	'Omeprazole'
];

export function load() {
	const uniqueMedicines = new Map<string, { name: string; slug: string; brands: number }>();

	medicines.forEach((med) => {
		const medicineName = (med as any).medicine_name;
		if (medicineName) {
			const slug = slugify(medicineName);
			if (uniqueMedicines.has(slug)) {
				const existing = uniqueMedicines.get(slug)!;
				existing.brands += 1;
			} else {
				uniqueMedicines.set(slug, {
					name: medicineName,
					slug: slug,
					brands: 1
				});
			}
		}
	});

	const allMeds = Array.from(uniqueMedicines.values()).sort((a, b) => a.name.localeCompare(b.name));

	const groups = allMeds.reduce((acc, med) => {
		const letter = med.name[0].toUpperCase();
		if (!acc[letter]) {
			acc[letter] = [];
		}
		acc[letter].push(med);
		return acc;
	}, {} as Record<string, typeof allMeds>);

	const groupedMeds = Object.keys(groups)
		.sort()
		.map((letter) => ({
			letter,
			items: groups[letter]
		}));

	const topSearchedMedicines = topSearched
		.map((name) => {
			const slug = slugify(name);
			return uniqueMedicines.get(slug);
		})
		.filter(Boolean);

	return {
		groups: groupedMeds,
		totalCount: allMeds.length,
		topSearched: topSearchedMedicines
	};
}
