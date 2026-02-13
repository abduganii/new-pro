import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";

import FormComboboxDemoInput from "@/components/forms/form-combobox";
import FormFileUpload from "@/components/forms/form-file-upload";
import FormLang from "@/components/forms/form-lang";
import FormTextArea from "@/components/forms/form-textarea";
import FormTextInput from "@/components/forms/form-text-input";
import LoadingButton from "@/components/loading-button";
import { Button } from "@/components/ui/button";
import { useLocalizedKey } from "@/hooks/use-localized-key";

export default function FormContent({ isPending }: { isPending: boolean }) {
  const { t } = useTranslation();
  const { id } = useParams();
  const { getLocalizedKey } = useLocalizedKey({ isBackend: true });
  const navigate = useNavigate();
  return (
    <div className="bg-background p-4 rounded-sm my-4">
      <div>
        <h3 className="text-3xl font-semibold mb-4">
          {id != "new" ? t("update") : t("add")}
        </h3>
        <FormLang />
      </div>

      <div className="grid row-start  gap-4 lg:grid-cols-2">
        <FormFileUpload name="photos" label="photo" acceptTypes="image/*" />{" "}
        <br />
        <FormTextInput
          isMultiple
          name="name"
          placeholder={t("name")}
          label={t("name")}
        />
        <FormComboboxDemoInput
          fieldNames={{ value: "id", label: getLocalizedKey("name") }}
          fetchUrl="/product-categories"
          name="productCategory"
          placeholder={"product-categories"}
          label={"product-categories"}
        />
        <FormComboboxDemoInput
          fieldNames={{ value: "id", label: "fullName" }}
          fetchUrl="/distributors"
          name="distributor"
          // disabled={id != "new"}
          placeholder={"distributors"}
          label={"distributors"}
        />
        {/* <FormMultComboboxDemoInput
          name="diseases"
          label="diseases"
          placeholder="diseases"
           fieldNames={{ value: "id", label: getLocalizedKey("name") }}
          fetchUrl="/diseases"
        /> */}
        {/* <FormTextArea
          isMultiple
          name="advantage"
          placeholder={"advantage"}
          label={"advantage"}
        /> */}
        <FormTextArea
          isMultiple
          name="storage"
          placeholder={"storage"}
          label={"storage"}
        />
        <FormTextArea
          isMultiple
          name="usage"
          placeholder={"usage"}
          label={"usage"}
        />
        <FormTextArea
          isMultiple
          name="description"
          placeholder={"description"}
          label={"description"}
        />
        <Button onClick={() => navigate(-1)} type="button" variant={"outline"}>
          {t("goBack")}
        </Button>
        <LoadingButton isPending={isPending}>{t("save")}</LoadingButton>
      </div>
    </div>
  );
}
