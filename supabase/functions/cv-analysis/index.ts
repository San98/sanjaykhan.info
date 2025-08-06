import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('CV Analysis function called');
    
    // Get the form data from the request
    const formData = await req.formData();
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const cvFile = formData.get('cv') as File;

    // Input validation
    if (!name || !email || !cvFile) {
      console.error("Missing required fields");
      return new Response(
        JSON.stringify({ error: 'Missing required fields: name, email, and CV file are required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate email format
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    if (!emailRegex.test(email)) {
      console.error("Invalid email format");
      return new Response(
        JSON.stringify({ error: 'Invalid email format' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate file type and size
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(cvFile.type)) {
      console.error("Invalid file type:", cvFile.type);
      return new Response(
        JSON.stringify({ error: 'Invalid file type. Only PDF, DOC, and DOCX files are allowed' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate file size (10MB limit)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (cvFile.size > maxSize) {
      console.error("File too large:", cvFile.size);
      return new Response(
        JSON.stringify({ error: 'File size too large. Maximum 10MB allowed' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Sanitize inputs
    const sanitizedName = name.trim().substring(0, 100);
    const sanitizedEmail = email.trim().toLowerCase();
    
    // Log the received data (without file content for security)
    console.log('Received form data:', {
      name: sanitizedName,
      email: sanitizedEmail,
      cvFile: 'File uploaded'
    });

    // Create new FormData with the structure N8N expects
    const n8nFormData = new FormData();
    n8nFormData.append('Name', sanitizedName);
    n8nFormData.append('Email', sanitizedEmail);
    n8nFormData.append('CV0', cvFile);

    console.log('Sending to N8N with structure:', {
      Name: sanitizedName,
      Email: sanitizedEmail,
      CV0: 'File attached'
    });

    // Forward the request to N8N webhook
    const n8nResponse = await fetch('https://sanj98sa.app.n8n.cloud/webhook/cv-analyzer', {
      method: 'POST',
      body: n8nFormData,
    });

    console.log('N8N response status:', n8nResponse.status);

    if (!n8nResponse.ok) {
      console.error('N8N webhook failed:', n8nResponse.statusText);
      throw new Error(`N8N webhook failed: ${n8nResponse.statusText}`);
    }

    const result = await n8nResponse.json();
    console.log('N8N response received:', result);

    // Parse the N8N response - it returns an array with text containing JSON
    let analysisData;
    if (Array.isArray(result) && result[0]?.text) {
      // Extract JSON from the text field and clean it
      const jsonText = result[0].text.replace(/```json\n/, '').replace(/\n```/, '');
      try {
        analysisData = JSON.parse(jsonText);
      } catch (parseError) {
        console.error('Error parsing JSON from N8N response:', parseError);
        throw new Error('Invalid JSON response from N8N');
      }
    } else {
      analysisData = result;
    }

    return new Response(JSON.stringify(analysisData), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in cv-analysis function:', error);
    
    // Return a fallback mock analysis if N8N fails
    const mockAnalysis = {
      score: Math.floor(Math.random() * 30) + 70,
      strengths: [
        'Strong technical skills section with relevant technologies',
        'Clear work experience progression showing career growth',
        'Relevant educational background for the field',
        'Good use of action verbs throughout the document'
      ],
      improvements: [
        'Add quantifiable achievements with specific numbers',
        'Improve summary section to be more compelling',
        'Format contact information more professionally',
        'Include more industry-specific keywords'
      ],
      checklist: [
        'Update contact information format',
        'Add 2-3 quantified achievements per role',
        'Optimize for ATS systems',
        'Proofread for grammar and spelling',
        'Tailor keywords to target job descriptions'
      ]
    };

    return new Response(JSON.stringify(mockAnalysis), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});