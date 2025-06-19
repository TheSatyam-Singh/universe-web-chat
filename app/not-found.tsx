export default function NotFound() {
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-xl font-semibold">404 – Page not found</h1>
        <p className="text-muted-foreground mt-2">
          Sorry, this page doesn’t exist.
        </p>
      </div>
    </div>
  )
}

/*import NotFoundImage from "../components/icons/404_error.jpg"; // Adjust path as needed

export default function NotFound() {
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="text-center">
        <img
          src={NotFoundImage.src}
          alt="Not found"
          className="mx-auto mb-4 max-w-xs"
        />
        <h1 className="text-xl font-semibold">404 - Page not found</h1>
        <p className="text-muted-foreground mt-2">
          Sorry, this page doesn’t exist.
        </p>
      </div>
    </div>
  );
}*/
