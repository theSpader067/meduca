'use server'

import { PrismaClient } from '@prisma/client'
import { auth } from '@clerk/nextjs/server';
import { PatientInfo } from '../patient/[[...patient_id]]/page';
const prisma = new PrismaClient()

export async function addPatient(patient: PatientInfo) {
  console.log('patient added@@@@@@@@@@@@@à', patient)
  try {
    const { userId } = await auth()
    if(!userId){
      throw new Error('User not found')
    }
    const p = await prisma.patient.create({
      data: {
          firstName: patient.firstName,
          lastName: patient.lastName,
          email: patient.email,
          phone: patient.phone,
          address: patient.address,
          dateOfBirth: patient.dateOfBirth,
          gender: patient.gender,
        },
      })
      console.log('patient added successfully@@@@@@@@@@@@@à', p)
      return {
        success: true,
        message: "Patient added successfully",
        patient: p,
      }
  }catch(error){
    console.log('patient added failed', error)
    
    return {
      success: false,
      message: 'Patient added failed',
      error: error,
    }
  }
}


export async function loadPatients() {
 
  try{
  const patients = await prisma.patient.findMany()
  const patientsParsed = patients.map((patient) => ({
    id: patient.id,
    firstName: patient.firstName,
    lastName: patient.lastName,
    email: patient.email,
    phone: patient.phone,
    address: patient.address,
    dateOfBirth: patient.dateOfBirth,
    gender: patient.gender,
  }))
  return {
    success: true,
    message: 'Patients loaded successfully',
    patients: patientsParsed,
  }
  }catch(error){
    console.log('error loading patients', error)
    return {
      success: false,
      message: 'Error loading patients',
      error: error,
    }
  }
}

export async function loadPatientInfo(patientId: string) {
  
  const patient = await prisma.patient.findUnique({
    where: {
      id: patientId,
    },
  })
  const patientParsed: PatientInfo = {
    id: patient?.id || "",
    firstName: patient?.firstName || "",
    lastName: patient?.lastName || "",
    email: patient?.email || "",
    phone: patient?.phone || "",
    address: patient?.address || "",
    dateOfBirth: patient?.dateOfBirth?.toISOString() || new Date().toISOString(),
    gender: patient?.gender || "",
    emergencyContact: patient?.emergencyContact as {
      name: string;
      relationship: string;
      phone: string;
    } | undefined,
    allergies: patient?.allergies || [],
  }
  return {
    success: true,
    message: 'Patient info loaded successfully',
    patient: patientParsed,
  }
}

export async function deletePatient(patientId: string) {
  const { userId } = await auth()
  if(!userId){
    throw new Error('User not found')
  }
  try{
    const patient = await prisma.patient.delete({
      where: {
        id: patientId,
      },
    })
    return {
      success: true,
      message: 'Patient deleted successfully',
      patient: patient,
    }
  }catch(error){
    console.log('error deleting patient', error)
    return {
      success: false,
      message: 'Error deleting patient',
      error: error,
    }
  }
}


export async function updatePatient(patientId: string, patient: PatientInfo) {

  try{
    const dateOfBirth = new Date(patient.dateOfBirth)
    const patientUpdated = await prisma.patient.update({
      where: {
        id: patientId,
      },
      data: {
        firstName: patient.firstName,
        lastName: patient.lastName,
        email: patient.email,
        phone: patient.phone,
        address: patient.address,
        dateOfBirth: dateOfBirth,
        gender: patient.gender,
        emergencyContact: patient.emergencyContact,
        allergies: patient.allergies,
      },  
    })
    return {
      success: true,
      message: 'Patient updated successfully',
      patient: patientUpdated,
    }
  }catch(error){
    console.log('error updating patient', error)
    return {  
      success: false,
      message: 'Error updating patient',
      error: error,
    }
  }
}