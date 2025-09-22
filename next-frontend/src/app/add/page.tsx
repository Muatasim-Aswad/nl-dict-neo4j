import { AddWordForm } from "@/components/forms/AddWordForm";

export default function AddWordPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Add New Word</h1>
          <p className="text-muted-foreground">
            Add a new Dutch word to the dictionary with its forms and relationships.
          </p>
        </div>

        {/* Form */}
        <AddWordForm />
      </div>
    </div>
  );
}
