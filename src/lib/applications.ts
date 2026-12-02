export type Application = {
    userId: number;
    id: number;
    title: string;
    body: string;
};

const API_URL = "https://jsonplaceholder.typicode.com";

export async function getApplications(): Promise<Application[]> {
    const response = await fetch(`${API_URL}/posts?_limit=10`, { next: { revalidate: 60 } });
    if (!response.ok) {
        throw new Error("Failed to fetch applicatons");
    }
    const data: Application[] = await response.json();
    return data;
}
export async function getApplicationById(
  id: string
): Promise<Application> {
  const response = await fetch(
    `${API_URL}/posts/${id}`,
    {
      next: {
        revalidate: 60,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Application not found");
  }

  const data: Application = await response.json();

  return data;
}