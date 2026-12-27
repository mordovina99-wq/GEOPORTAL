/**
 * Asynchronous loading of project data from a static JSON file.
 * The promise is cached so the file is requested only once.
 */
let cache = null;

export function getProjects() {
  if (!cache) {
    const url = new URL('data/projects.json', document.baseURI);
    cache = fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .catch((error) => {
        cache = null; // allow a retry on the next call
        throw error;
      });
  }
  return cache;
}

export async function getProject(id) {
  const projects = await getProjects();
  return projects.find((project) => project.id === id) ?? null;
}
