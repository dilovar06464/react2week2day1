
import { useUsersStore } from "@/model/users";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
// ИСПРАВЛЕНО: Указан точный прямой путь до вашего Zustand стора
import { useFormik } from "formik";

interface FormikInterface {
  images?: any | null;
  name: string;
  description: string;
}

interface AddModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddModal({ open, onOpenChange }: AddModalProps) {
  // ИСПРАВЛЕНО: Достаем корректный метод postUsers из стора
  const { postUsers } = useUsersStore(); 

  const formik = useFormik<FormikInterface>({
    initialValues: {
      images: null,
      name: "",
      description: "",
    },
    async onSubmit(values) {
      const formData = new FormData();
      
      if (values.images) {
        formData.append("images", values.images);
      }
      formData.append("name", values.name);
      formData.append("description", values.description);

      try {
        // ИСПРАВЛЕНО: Вызываем метод во множественном числе postUsers
        await postUsers(formData); 
        formik.resetForm();
        onOpenChange(false); // Закрываем окно только после успешного ответа сервера
      } catch (err) {
        console.error("Ошибка при сохранении пользователя:", err);
      }
    },
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={formik.handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add User</DialogTitle>
            <DialogDescription>Add new user</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="file-1">File</Label>
              <Input
                name="images"
                type="file"
                id="file-1"
                onChange={(e) => {
                  const files = e.target.files;
                  if (files && files.length > 0) {
                    formik.setFieldValue("images", files[0]); 
                  }
                }}
              />
            </Field>
            <Field>
              <Label htmlFor="name-1">Name</Label>
              <Input
                name="name"
                id="name-1"
                value={formik.values.name}
                onChange={formik.handleChange}
              />
            </Field>
            <Field>
              <Label htmlFor="username-1">Description</Label>
              <Input
                name="description"
                value={formik.values.description}
                onChange={formik.handleChange}
                id="username-1"
              />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}