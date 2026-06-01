/** @type {import('@sveltejs/kit').RequestHandler} */
export async function GET() {
  return new Response(null, { status: 204 });
}