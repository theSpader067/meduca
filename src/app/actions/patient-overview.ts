'use server'

import { LabResult, MedicalRecord, Medication, PrismaClient, VitalSign } from '@prisma/client'
import { MedicalRecord as MedicalRecordType, UnitLabTest } from '../patient/[[...patient_id]]/page';
import { VitalSign as VitalSignType } from '../patient/[[...patient_id]]/page';
import { Medication as MedicationType } from '../patient/[[...patient_id]]/page';
import { Consultation as ConsultationType } from '../patient/[[...patient_id]]/page';
import { LabResult as LabResultType } from '../patient/[[...patient_id]]/page';
import { auth } from '@clerk/nextjs/server';
import { PatientInfo } from '../patient/[[...patient_id]]/page';
const prisma = new PrismaClient()

//////////////////////////////////////////////////////
// Lab Results
//////////////////////////////////////////////////////
export async function getLabResults(patientId: string) {
    const labResults = await prisma.labResult.findMany({
        where: {
            patientId: patientId
        },
        include: {
            unitLabTests: true
        }
    })

    const labsParsed: LabResultType[] = labResults.map((lab) => {
        return {
            id: lab.id,
            test: lab.test,
            date: lab.date,
            status: lab.status as "normal" | "abnormal" | "pending",
            value: lab.value || undefined,
            range: lab.range || undefined,
            notes: lab.notes || undefined,
            orderedBy: lab.orderedBy,
            patientId: lab.patientId,
            createdAt: lab.createdAt,
            updatedAt: lab.updatedAt,

            unitLabTests: lab.unitLabTests.map((unitLabTest: UnitLabTest) => {
                return {
                    id: unitLabTest.id,
                    name: unitLabTest.name,
                    value: unitLabTest.value,
                    range: unitLabTest.range,
                    notes: unitLabTest.notes

                }
            })
        }
    })

    return labsParsed
}

export async function createLabResult(labResult: LabResultType) {
    const lab_res = await prisma.labResult.create({
        data: {
            id: labResult.id,
            patient: {
                connect: {
                    id: labResult.patientId
                }
            },
            test: labResult.test,
            date: labResult.date,
            status: labResult.status,
            value: labResult.value,
            range: labResult.range,
            notes: labResult.notes,
            orderedBy: labResult.orderedBy,

            unitLabTests: {
                create: labResult.unitLabTests.map((unitLabTest) => ({
                    name: unitLabTest.name,
                    value: unitLabTest.value,
                    range: unitLabTest.range,
                    notes: unitLabTest.notes
                }))
            }
        }
    })
    return lab_res
}


//////////////////////////////////////////////////////
// Medications
//////////////////////////////////////////////////////
export async function getMedications(patientId: string) {
    const medications = await prisma.medication.findMany({
        where: {
            patientId: patientId
        }
    })

    const medicationsParsed: MedicationType[] = medications.map((medication) => {
        return {
            id: medication.id,
            name: medication.name,
            ordonnance: medication.ordonnance,
            instructions: medication.instructions,
            status: medication.status ,
            startedAt: medication.startedAt,
            stoppedAt: medication.stoppedAt || null,
            patientId: medication.patientId,
            createdAt: medication.createdAt,
            updatedAt: medication.updatedAt,
        }
    })

    return medicationsParsed
}

export async function createMedication(medication: MedicationType) {
    const medication_res = await prisma.medication.create({
        data: {
            id: medication.id,
            patient: {
                connect: {
                    id: medication.patientId
                }
            },
            name: medication.name,
            ordonnance: medication.ordonnance,
            instructions: medication.instructions,
            status: medication.status,
            startedAt: medication.startedAt,
            stoppedAt: medication.stoppedAt || null,
        }
    })
    return medication_res
}


//////////////////////////////////////////////////////
// Vital Signs
//////////////////////////////////////////////////////
export async function getVitalSigns(patientId: string) {
    const vitalTypes = ["Blood Pressure", "Heart Rate", "Temperature", "Weight", "Height", "Oxygen Saturation", "Respiratory Rate"]
    //for each vital sign type, find the latest vital sign for the patient
    const latestVitalSigns: VitalSignType[] = []
    for (const vitalType of vitalTypes) {
        const latestVitalSign = await prisma.vitalSign.findFirst({
            where: {
                patientId: patientId,
                type: vitalType
            },
            include: {
                patient: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        })
        if (latestVitalSign) {
            latestVitalSigns.push(latestVitalSign)
        }
    }

    const vitalSignsParsed: VitalSignType[] = latestVitalSigns.map((vitalSign: VitalSignType) => {
        return {
            type: vitalSign.type,
            value: vitalSign.value,
            unit: vitalSign.unit,
            status: vitalSign.status,
            icon: vitalSign.icon,
            color: vitalSign.color,
            date: vitalSign.date,
            time: vitalSign.time,
        }
    })

    return vitalSignsParsed
}

export async function createVitalSigns(vitalSigns: VitalSignType[], patientId: string) {
    vitalSigns.forEach(async (vitalSign) => {
        await prisma.vitalSign.create({
            data: {
                type: vitalSign.type,
                value: vitalSign.value,
                unit: vitalSign.unit,
                status: vitalSign.status,
                icon: vitalSign.icon,
                color: vitalSign.color,
                date: vitalSign.date,
                time: vitalSign.time,
                patient: {
                    connect: {
                        id: patientId
                    }
                }
            }
        })
    })
    return vitalSigns
}



//////////////////////////////////////////////////////
// Medical Records
//////////////////////////////////////////////////////
export async function getMedicalRecords(patientId: string) {
    const medicalRecords = await prisma.medicalRecord.findMany({
        where: {
            patientId: patientId
        }
    })

    const medicalRecordsParsed: MedicalRecordType[] = medicalRecords.map((mr) => {
        return {
            id: mr.id,
            records: mr.records as any,
            patientId: mr.patientId || "",
            createdAt: mr.createdAt.toString(),
            updatedAt: mr.updatedAt.toString(),

        }
    })

    return medicalRecordsParsed
}


export async function addMedicalRecord(patientId: string, record: MedicalRecordType ) {
  
    try{
      const newRecord = await prisma.medicalRecord.create({
        data: {
          patientId,
          records: record.records,
        },
      })
      return {
        success: true,
        message: 'Record added successfully',
        record: newRecord,
      }
    }catch(error){
      console.error('Error adding record', error)
      return {
        success: false,
        message: 'Error adding record',
      }
    }
  }


//////////////////////////////////////////////////////
// Consultations
//////////////////////////////////////////////////////
export async function getConsultations(patientId: string) {
    const consultations = await prisma.appointment.findMany({
        where: {
            patientId: patientId,
            status: "completed"
        },
        include: {
            notes: true
        }
    })

    const consultationsParsed: ConsultationType[] = consultations.map((consultation) => {
        return {
            id: consultation.id,
            date: consultation.date.toString(),
            motif: consultation.motif,
            status: "completed",
            notes: consultation.notes.map((note) => {
                return {
                    id: note.id,
                    content: note.content,
                    status: note.status
                }
            })
        }
    })

    return consultationsParsed
}
