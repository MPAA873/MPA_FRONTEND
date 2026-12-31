export const cleanDoi = (doi) =>
    String(doi || "").trim().replace(/^(https?:\/\/(dx\.)?doi\.org\/|doi:\s*)/i, "");

export const doiUrl = (doi) => {
    const d = cleanDoi(doi);
    return d ? `https://doi.org/${d}` : "";
};