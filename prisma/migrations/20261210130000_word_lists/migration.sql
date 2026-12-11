CREATE TABLE "word_list_categories" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "title" VARCHAR(64) NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "word_list_categories_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "word_lists" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "category_id" INTEGER,
    "title" VARCHAR(96) NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "word_lists_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "word_list_items" (
    "word_list_id" INTEGER NOT NULL,
    "word_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "word_list_items_pkey" PRIMARY KEY ("word_list_id", "word_id")
);

CREATE UNIQUE INDEX "word_list_categories_user_id_title_key" ON "word_list_categories"("user_id", "title");
CREATE INDEX "word_list_categories_user_id_idx" ON "word_list_categories"("user_id");
CREATE INDEX "word_lists_user_id_idx" ON "word_lists"("user_id");
CREATE INDEX "word_lists_category_id_idx" ON "word_lists"("category_id");
CREATE INDEX "word_list_items_word_id_idx" ON "word_list_items"("word_id");

ALTER TABLE "word_list_categories" ADD CONSTRAINT "word_list_categories_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "word_lists" ADD CONSTRAINT "word_lists_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "word_lists" ADD CONSTRAINT "word_lists_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "word_list_categories"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "word_list_items" ADD CONSTRAINT "word_list_items_word_list_id_fkey" FOREIGN KEY ("word_list_id") REFERENCES "word_lists"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "word_list_items" ADD CONSTRAINT "word_list_items_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;
