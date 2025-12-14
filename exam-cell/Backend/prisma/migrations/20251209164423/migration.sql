/*
  Warnings:

  - You are about to drop the `students` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "students";

-- CreateTable
CREATE TABLE "Test" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "rollNo" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Test_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "student" (
    "student_id" BIGSERIAL NOT NULL,
    "roll_no" TEXT NOT NULL,
    "prn_number" TEXT NOT NULL,
    "aadhar_id" CHAR(12) NOT NULL,
    "abc_id" CHAR(12),
    "surname" TEXT NOT NULL,
    "first_name" TEXT NOT NULL,
    "fathers_name" TEXT NOT NULL,
    "mothers_name" TEXT NOT NULL,
    "date_of_birth" DATE NOT NULL,
    "gender" TEXT,
    "student_phone" CHAR(10) NOT NULL,
    "parent_phone" CHAR(10) NOT NULL,
    "parent_email" TEXT,
    "caste" TEXT,
    "religion" TEXT,
    "address" TEXT NOT NULL,
    "branch" TEXT NOT NULL,
    "semester" INTEGER NOT NULL,
    "division" TEXT,
    "admission_year" INTEGER NOT NULL,
    "graduation_year" INTEGER NOT NULL,
    "academic_year" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "student_pkey" PRIMARY KEY ("student_id")
);

-- CreateTable
CREATE TABLE "subject" (
    "subject_id" SERIAL NOT NULL,
    "subject_code" TEXT NOT NULL,
    "subject_name" TEXT NOT NULL,
    "branch" TEXT NOT NULL,
    "semester" INTEGER NOT NULL,

    CONSTRAINT "subject_pkey" PRIMARY KEY ("subject_id")
);

-- CreateTable
CREATE TABLE "subject_component" (
    "subject_component_id" SERIAL NOT NULL,
    "subject_id" INTEGER NOT NULL,
    "component_name" TEXT NOT NULL,
    "subcategory_name" TEXT,
    "component_type" TEXT NOT NULL,
    "max_marks" INTEGER NOT NULL,
    "passing_marks" INTEGER NOT NULL,
    "grace_range" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "subject_component_pkey" PRIMARY KEY ("subject_component_id")
);

-- CreateTable
CREATE TABLE "marks_master" (
    "marks_id" SERIAL NOT NULL,
    "student_id" BIGINT NOT NULL,
    "subject_id" INTEGER NOT NULL,
    "exam_type" TEXT NOT NULL,
    "academic_year" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "marks_master_pkey" PRIMARY KEY ("marks_id")
);

-- CreateTable
CREATE TABLE "marks_component" (
    "marks_component_id" SERIAL NOT NULL,
    "marks_id" INTEGER NOT NULL,
    "component_name" TEXT NOT NULL,
    "subcategory_name" TEXT,
    "marks_obtained" INTEGER NOT NULL,
    "max_marks" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "marks_component_pkey" PRIMARY KEY ("marks_component_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Test_rollNo_key" ON "Test"("rollNo");

-- CreateIndex
CREATE UNIQUE INDEX "student_roll_no_key" ON "student"("roll_no");

-- CreateIndex
CREATE UNIQUE INDEX "student_prn_number_key" ON "student"("prn_number");

-- CreateIndex
CREATE UNIQUE INDEX "student_aadhar_id_key" ON "student"("aadhar_id");

-- CreateIndex
CREATE UNIQUE INDEX "student_abc_id_key" ON "student"("abc_id");

-- CreateIndex
CREATE UNIQUE INDEX "student_student_phone_key" ON "student"("student_phone");

-- CreateIndex
CREATE UNIQUE INDEX "student_parent_phone_key" ON "student"("parent_phone");

-- CreateIndex
CREATE UNIQUE INDEX "subject_subject_code_key" ON "subject"("subject_code");

-- CreateIndex
CREATE UNIQUE INDEX "marks_master_student_id_subject_id_exam_type_academic_year_key" ON "marks_master"("student_id", "subject_id", "exam_type", "academic_year");

-- AddForeignKey
ALTER TABLE "subject_component" ADD CONSTRAINT "subject_component_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subject"("subject_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "marks_master" ADD CONSTRAINT "marks_master_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "student"("student_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "marks_master" ADD CONSTRAINT "marks_master_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subject"("subject_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "marks_component" ADD CONSTRAINT "marks_component_marks_id_fkey" FOREIGN KEY ("marks_id") REFERENCES "marks_master"("marks_id") ON DELETE RESTRICT ON UPDATE CASCADE;
