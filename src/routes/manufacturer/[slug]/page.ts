function load({ params }) {
    const { slug } = params;
    return slug.toUpperCase();
}