const data = [
	{
		madicine_name: 'Paracetamol',
		brand_name: 'Tylenol',
		description:
			'Paracetamol, also known as acetaminophen, is a common over-the-counter medication used to relieve pain and reduce fever. It is often used to treat headaches, muscle aches, arthritis, backaches, toothaches, colds, and fevers. Paracetamol works by blocking the production of certain chemicals in the body that cause pain and inflammation. It is generally considered safe when taken as directed, but it can be harmful in large doses or when combined with alcohol.',
		price: 5.99,
		availability: 'In Stock',
		dosage_form: 'Tablet',
		strength: '500 mg',
		manufacturer: 'Johnson & Johnson',
		side_effects: ['Nausea', 'Allergic reactions', 'Liver damage (in high doses)']
	},
	{
		madicine_name: 'Ibuprofen',
		brand_name: 'Advil',
		description:
			'Ibuprofen is a nonsteroidal anti-inflammatory drug (NSAID) commonly used to relieve pain, reduce inflammation, and lower fever. It is often used to treat conditions such as headaches, muscle aches, arthritis, menstrual cramps, and minor injuries. Ibuprofen works by blocking the production of prostaglandins, which are chemicals in the body that cause pain and inflammation. It is generally considered safe when taken as directed, but it can cause side effects such as stomach upset, ulcers, and increased risk of heart attack or stroke when used in high doses or for long periods.',
		price: 7.99,
		availability: 'In Stock',
		dosage_form: 'Tablet',
		strength: '200 mg',
		manufacturer: 'Pfizer',
		side_effects: [
			'Stomach upset',
			'Ulcers',
			'Increased risk of heart attack or stroke (in high doses)'
		]
	},
	{
		madicine_name: 'Amoxicillin',
		brand_name: 'Amoxil',
		description:
			'Amoxicillin is a penicillin-type antibiotic used to treat a variety of bacterial infections. It is commonly prescribed for respiratory tract infections, ear infections, urinary tract infections, and skin infections. Amoxicillin works by inhibiting the growth of bacteria, allowing the body’s immune system to fight off the infection. It is generally considered safe when taken as directed, but it can cause side effects such as allergic reactions, diarrhea, and yeast infections.',
		price: 12.99,
		availability: 'In Stock',
		dosage_form: 'Capsule',
		strength: '500 mg',
		manufacturer: 'GlaxoSmithKline',
		side_effects: ['Allergic reactions', 'Diarrhea', 'Yeast infections']
	},
	{
		madicine_name: 'Lisinopril',
		brand_name: 'Zestril',
		description:
			'Lisinopril is an angiotensin-converting enzyme (ACE) inhibitor used to treat high blood pressure and heart failure. It works by relaxing blood vessels, allowing blood to flow more easily and reducing the workload on the heart. Lisinopril is often prescribed to prevent strokes, heart attacks, and kidney problems in people with high blood pressure or heart failure. It is generally considered safe when taken as directed, but it can cause side effects such as dizziness, cough, and increased potassium levels.',
		price: 9.99,
		availability: 'In Stock',
		dosage_form: 'Tablet',
		strength: '10 mg',
		manufacturer: 'Merck & Co.',
		side_effects: ['Dizziness', 'Cough', 'Increased potassium levels']
	},
	{
		madicine_name: 'Ciprofloxacin',
		brand_name: 'Cipro',
		description:
			'Ciprofloxacin is a fluoroquinolone antibiotic used to treat a variety of bacterial infections, including urinary tract infections, respiratory tract infections, and skin infections. It works by inhibiting the enzymes that bacteria need to replicate and repair their DNA, ultimately leading to the death of the bacteria. Ciprofloxacin is generally considered safe when taken as directed, but it can cause side effects such as nausea, diarrhea, and increased sensitivity to sunlight.',
		price: 14.99,
		availability: 'In Stock',
		dosage_form: 'Tablet',
		strength: '500 mg',
		manufacturer: 'Bayer',
		side_effects: ['Nausea', 'Diarrhea', 'Increased sensitivity to sunlight']
	},
	{
		madicine_name: 'Cefexime',
		brand_name: 'Suprax',
		description:
			'Cefexime is a cephalosporin antibiotic used to treat a variety of bacterial infections, including respiratory tract infections, ear infections, and urinary tract infections. It works by inhibiting the synthesis of the bacterial cell wall, leading to the death of the bacteria. Cefexime is generally considered safe when taken as directed, but it can cause side effects such as diarrhea, nausea, and allergic reactions.',
		price: 11.99,
		availability: 'In Stock',
		dosage_form: 'Tablet',
		strength: '400 mg',
		manufacturer: 'AstraZeneca',
		side_effects: ['Diarrhea', 'Nausea', 'Allergic reactions']
	},
	{
		madicine_name: 'Omeprazole',
		brand_name: 'Prilosec',
		description:
			'Omeprazole is a proton pump inhibitor (PPI) used to treat gastroesophageal reflux disease (GERD), stomach ulcers, and other conditions related to excess stomach acid. It works by blocking the enzyme in the stomach lining that produces acid, thereby reducing the amount of acid in the stomach. Omeprazole is generally considered safe when taken as directed, but it can cause side effects such as headache, diarrhea, and abdominal pain.',
		price: 8.99,
		availability: 'In Stock',
		dosage_form: 'Tablet',
		strength: '20 mg',
		manufacturer: 'AstraZeneca',
		side_effects: ['Headache', 'Diarrhea', 'Abdominal pain']
	}
];

export async function load({ params }) {
	// Return few random objects as this is dummy request
    const dataToReturn = [];
    for (let i = 0; i < 3; i++) {
        const randomIndex = Math.floor(Math.random() * data.length);
        dataToReturn.push(data[randomIndex]);
    }
    const medicine = dataToReturn.find((item) => item.madicine_name.toLowerCase() === params.slug.toLowerCase());
	if (medicine) {
		return dataToReturn.push(medicine);
	}
	return {data:dataToReturn};
}
