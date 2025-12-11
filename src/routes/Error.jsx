import MainNavigation from "../components/MainNavigation";

function ErrorPage() {
  return (
    <>
      <MainNavigation />
      <main className="main">
        <h1>Oops! An error occurred.</h1>
        <p>Sorry, something went wrong.</p>
      </main>
    </>
  );
}

export default ErrorPage;