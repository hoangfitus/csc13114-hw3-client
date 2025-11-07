import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Welcome</CardTitle>
          <CardDescription className="text-lg">
            User Registration System
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-center text-muted-foreground">
            Create an account or sign in to get started with our platform.
          </p>
          <div className="flex flex-col gap-3">
            <Link to="/signup" className="w-full">
              <Button className="w-full" size="lg">
                Sign Up
              </Button>
            </Link>
            <Link to="/login" className="w-full">
              <Button variant="outline" className="w-full" size="lg">
                Login
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
