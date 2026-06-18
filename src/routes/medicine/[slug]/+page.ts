import { data } from "$lib/index";

function load({ params }) {
    const { slug } = params;
    return {
        medicine: data.find(med => med.medicine_name.toLowerCase() === slug.toLowerCase())
    };
    }