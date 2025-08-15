import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const {
      parentName,
      parentEmail,
      parentPhone,
      childName,
      childAge,
      classApplying,
      previousSchool,
      specialNeeds,
      message
    } = await request.json()

    // Basic validation
    if (!parentName || !parentEmail || !childName || !classApplying) {
      return NextResponse.json(
        { error: 'Parent name, email, child name, and class are required' },
        { status: 400 }
      )
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    // Email to school
    const schoolEmailOptions = {
      from: process.env.SMTP_USER,
      to: process.env.ADMISSIONS_EMAIL || 'admissions@vicview.ac.ug',
      subject: `New Application: ${childName} for ${classApplying}`,
      html: `
        <h2>New School Application</h2>
        <h3>Parent Information</h3>
        <p><strong>Name:</strong> ${parentName}</p>
        <p><strong>Email:</strong> ${parentEmail}</p>
        <p><strong>Phone:</strong> ${parentPhone || 'Not provided'}</p>
        
        <h3>Child Information</h3>
        <p><strong>Name:</strong> ${childName}</p>
        <p><strong>Age:</strong> ${childAge || 'Not provided'}</p>
        <p><strong>Class Applying For:</strong> ${classApplying}</p>
        <p><strong>Previous School:</strong> ${previousSchool || 'Not provided'}</p>
        <p><strong>Special Needs:</strong> ${specialNeeds || 'None mentioned'}</p>
        
        ${message ? `<h3>Additional Message</h3><p>${message.replace(/\n/g, '<br>')}</p>` : ''}
        
        <hr>
        <p><em>Sent from Vic View School website application form</em></p>
        <p><em>Application received on: ${new Date().toLocaleString()}</em></p>
      `,
    }

    // Auto-reply to parent
    const autoReplyOptions = {
      from: process.env.SMTP_USER,
      to: parentEmail,
      subject: 'Application Received - Vic View School',
      html: `
        <h2>Application Successfully Submitted!</h2>
        <p>Dear ${parentName},</p>
        <p>Thank you for your interest in Vic View Nursery & Primary School. We have successfully received your application for <strong>${childName}</strong> for <strong>${classApplying}</strong>.</p>
        
        <h3>Next Steps:</h3>
        <ul>
          <li>Our admissions team will review your application within 5 working days</li>
          <li>You will receive a call to schedule an interview/assessment</li>
          <li>Please prepare the required documents as listed on our website</li>
          <li>Feel free to contact us if you have any questions</li>
        </ul>
        
        <h3>Required Documents:</h3>
        <ul>
          <li>Birth certificate (certified copy)</li>
          <li>Passport photos (4 copies)</li>
          <li>Previous school report (if applicable)</li>
          <li>Medical report from certified health facility</li>
          <li>Vaccination certificate</li>
          <li>Parent/Guardian identification documents</li>
          <li>Proof of residence</li>
        </ul>
        
        <p><strong>WhatsApp Contact:</strong> <a href="https://wa.me/256123456789?text=Hello%20Vic%20View%20School.%20I%20submitted%20an%20application%20for%20${encodeURIComponent(childName)}.">Click here to chat with us</a></p>
        
        <hr>
        <p>Best regards,<br>
        Admissions Office<br>
        Vic View Nursery & Primary School<br>
        Phone: +256 123 456 789<br>
        Email: admissions@vicview.ac.ug</p>
      `,
    }

    // Send emails
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      await transporter.sendMail(schoolEmailOptions)
      await transporter.sendMail(autoReplyOptions)
    } else {
      // Log the application if email is not configured
      console.log('Application submission:', {
        parentName,
        parentEmail,
        parentPhone,
        childName,
        childAge,
        classApplying,
        previousSchool,
        specialNeeds,
        message,
        timestamp: new Date().toISOString(),
      })
    }

    return NextResponse.json({ 
      success: true,
      message: 'Application submitted successfully! Check your email for confirmation.'
    })
  } catch (error) {
    console.error('Application form error:', error)
    return NextResponse.json(
      { error: 'Failed to submit application. Please try again.' },
      { status: 500 }
    )
  }
}
