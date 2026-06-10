import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Create Call Analytics Category",
					"value": "Create Call Analytics Category",
					"action": "Create Call Analytics Category",
					"description": "<p>Creates a new Call Analytics category.</p> <p>All categories are automatically applied to your Call Analytics transcriptions. Note that in order to apply categories to your transcriptions, you must create them before submitting your transcription request, as categories cannot be applied retroactively.</p> <p>When creating a new category, you can use the <code>InputType</code> parameter to label the category as a <code>POST_CALL</code> or a <code>REAL_TIME</code> category. <code>POST_CALL</code> categories can only be applied to post-call transcriptions and <code>REAL_TIME</code> categories can only be applied to real-time transcriptions. If you do not include <code>InputType</code>, your category is created as a <code>POST_CALL</code> category by default.</p> <p>Call Analytics categories are composed of rules. For each category, you must create between 1 and 20 rules. Rules can include these parameters: , , , and .</p> <p>To update an existing category, see .</p> <p>To learn more about Call Analytics categories, see <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-batch.html\">Creating categories for post-call transcriptions</a> and <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-stream.html\">Creating categories for real-time transcriptions</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory"
						}
					}
				},
				{
					"name": "Create Language Model",
					"value": "Create Language Model",
					"action": "Create Language Model",
					"description": "<p>Creates a new custom language model.</p> <p>When creating a new custom language model, you must specify:</p> <ul> <li> <p>If you want a Wideband (audio sample rates over 16,000 Hz) or Narrowband (audio sample rates under 16,000 Hz) base model</p> </li> <li> <p>The location of your training and tuning files (this must be an Amazon S3 URI)</p> </li> <li> <p>The language of your model</p> </li> <li> <p>A unique name for your model</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.CreateLanguageModel"
						}
					}
				},
				{
					"name": "Create Medical Vocabulary",
					"value": "Create Medical Vocabulary",
					"action": "Create Medical Vocabulary",
					"description": "<p>Creates a new custom medical vocabulary.</p> <p>Before creating a new custom medical vocabulary, you must first upload a text file that contains your vocabulary table into an Amazon S3 bucket. Note that this differs from , where you can include a list of terms within your request using the <code>Phrases</code> flag; <code>CreateMedicalVocabulary</code> does not support the <code>Phrases</code> flag and only accepts vocabularies in table format.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary request fails. Refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html\">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html\">Custom vocabularies</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.CreateMedicalVocabulary"
						}
					}
				},
				{
					"name": "Create Vocabulary",
					"value": "Create Vocabulary",
					"action": "Create Vocabulary",
					"description": "<p>Creates a new custom vocabulary.</p> <p>When creating a new custom vocabulary, you can either upload a text file that contains your new entries, phrases, and terms into an Amazon S3 bucket and include the URI in your request. Or you can include a list of terms directly in your request using the <code>Phrases</code> flag.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary request fails. Refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html\">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html\">Custom vocabularies</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.CreateVocabulary"
						}
					}
				},
				{
					"name": "Create Vocabulary Filter",
					"value": "Create Vocabulary Filter",
					"action": "Create Vocabulary Filter",
					"description": "<p>Creates a new custom vocabulary filter.</p> <p>You can use custom vocabulary filters to mask, delete, or flag specific words from your transcript. Custom vocabulary filters are commonly used to mask profanity in transcripts.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary filter request fails. Refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html\">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/vocabulary-filtering.html\">Vocabulary filtering</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.CreateVocabularyFilter"
						}
					}
				},
				{
					"name": "Delete Call Analytics Category",
					"value": "Delete Call Analytics Category",
					"action": "Delete Call Analytics Category",
					"description": "Deletes a Call Analytics category. To use this operation, specify the name of the category you want to delete using <code>CategoryName</code>. Category names are case sensitive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory"
						}
					}
				},
				{
					"name": "Delete Call Analytics Job",
					"value": "Delete Call Analytics Job",
					"action": "Delete Call Analytics Job",
					"description": "Deletes a Call Analytics job. To use this operation, specify the name of the job you want to delete using <code>CallAnalyticsJobName</code>. Job names are case sensitive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob"
						}
					}
				},
				{
					"name": "Delete Language Model",
					"value": "Delete Language Model",
					"action": "Delete Language Model",
					"description": "Deletes a custom language model. To use this operation, specify the name of the language model you want to delete using <code>ModelName</code>. custom language model names are case sensitive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.DeleteLanguageModel"
						}
					}
				},
				{
					"name": "Delete Medical Transcription Job",
					"value": "Delete Medical Transcription Job",
					"action": "Delete Medical Transcription Job",
					"description": "Deletes a medical transcription job. To use this operation, specify the name of the job you want to delete using <code>MedicalTranscriptionJobName</code>. Job names are case sensitive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob"
						}
					}
				},
				{
					"name": "Delete Medical Vocabulary",
					"value": "Delete Medical Vocabulary",
					"action": "Delete Medical Vocabulary",
					"description": "Deletes a custom medical vocabulary. To use this operation, specify the name of the custom vocabulary you want to delete using <code>VocabularyName</code>. Custom vocabulary names are case sensitive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.DeleteMedicalVocabulary"
						}
					}
				},
				{
					"name": "Delete Transcription Job",
					"value": "Delete Transcription Job",
					"action": "Delete Transcription Job",
					"description": "Deletes a transcription job. To use this operation, specify the name of the job you want to delete using <code>TranscriptionJobName</code>. Job names are case sensitive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.DeleteTranscriptionJob"
						}
					}
				},
				{
					"name": "Delete Vocabulary",
					"value": "Delete Vocabulary",
					"action": "Delete Vocabulary",
					"description": "Deletes a custom vocabulary. To use this operation, specify the name of the custom vocabulary you want to delete using <code>VocabularyName</code>. Custom vocabulary names are case sensitive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.DeleteVocabulary"
						}
					}
				},
				{
					"name": "Delete Vocabulary Filter",
					"value": "Delete Vocabulary Filter",
					"action": "Delete Vocabulary Filter",
					"description": "Deletes a custom vocabulary filter. To use this operation, specify the name of the custom vocabulary filter you want to delete using <code>VocabularyFilterName</code>. Custom vocabulary filter names are case sensitive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.DeleteVocabularyFilter"
						}
					}
				},
				{
					"name": "Describe Language Model",
					"value": "Describe Language Model",
					"action": "Describe Language Model",
					"description": "<p>Provides information about the specified custom language model.</p> <p>This operation also shows if the base language model that you used to create your custom language model has been updated. If Amazon Transcribe has updated the base model, you can create a new custom language model using the updated base model.</p> <p>If you tried to create a new custom language model and the request wasn't successful, you can use <code>DescribeLanguageModel</code> to help identify the reason for this failure.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.DescribeLanguageModel"
						}
					}
				},
				{
					"name": "Get Call Analytics Category",
					"value": "Get Call Analytics Category",
					"action": "Get Call Analytics Category",
					"description": "<p>Provides information about the specified Call Analytics category.</p> <p>To get a list of your Call Analytics categories, use the operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.GetCallAnalyticsCategory"
						}
					}
				},
				{
					"name": "Get Call Analytics Job",
					"value": "Get Call Analytics Job",
					"action": "Get Call Analytics Job",
					"description": "<p>Provides information about the specified Call Analytics job.</p> <p>To view the job's status, refer to <code>CallAnalyticsJobStatus</code>. If the status is <code>COMPLETED</code>, the job is finished. You can find your completed transcript at the URI specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p> <p>If you enabled personally identifiable information (PII) redaction, the redacted transcript appears at the location specified in <code>RedactedTranscriptFileUri</code>.</p> <p>If you chose to redact the audio in your media file, you can find your redacted media file at the location specified in <code>RedactedMediaFileUri</code>.</p> <p>To get a list of your Call Analytics jobs, use the operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.GetCallAnalyticsJob"
						}
					}
				},
				{
					"name": "Get Medical Transcription Job",
					"value": "Get Medical Transcription Job",
					"action": "Get Medical Transcription Job",
					"description": "<p>Provides information about the specified medical transcription job.</p> <p>To view the status of the specified medical transcription job, check the <code>TranscriptionJobStatus</code> field. If the status is <code>COMPLETED</code>, the job is finished. You can find the results at the location specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p> <p>To get a list of your medical transcription jobs, use the operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob"
						}
					}
				},
				{
					"name": "Get Medical Vocabulary",
					"value": "Get Medical Vocabulary",
					"action": "Get Medical Vocabulary",
					"description": "<p>Provides information about the specified custom medical vocabulary.</p> <p>To view the status of the specified custom medical vocabulary, check the <code>VocabularyState</code> field. If the status is <code>READY</code>, your custom vocabulary is available to use. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your vocabulary failed.</p> <p>To get a list of your custom medical vocabularies, use the operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.GetMedicalVocabulary"
						}
					}
				},
				{
					"name": "Get Transcription Job",
					"value": "Get Transcription Job",
					"action": "Get Transcription Job",
					"description": "<p>Provides information about the specified transcription job.</p> <p>To view the status of the specified transcription job, check the <code>TranscriptionJobStatus</code> field. If the status is <code>COMPLETED</code>, the job is finished. You can find the results at the location specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p> <p>If you enabled content redaction, the redacted transcript can be found at the location specified in <code>RedactedTranscriptFileUri</code>.</p> <p>To get a list of your transcription jobs, use the operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.GetTranscriptionJob"
						}
					}
				},
				{
					"name": "Get Vocabulary",
					"value": "Get Vocabulary",
					"action": "Get Vocabulary",
					"description": "<p>Provides information about the specified custom vocabulary.</p> <p>To view the status of the specified custom vocabulary, check the <code>VocabularyState</code> field. If the status is <code>READY</code>, your custom vocabulary is available to use. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your custom vocabulary failed.</p> <p>To get a list of your custom vocabularies, use the operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.GetVocabulary"
						}
					}
				},
				{
					"name": "Get Vocabulary Filter",
					"value": "Get Vocabulary Filter",
					"action": "Get Vocabulary Filter",
					"description": "<p>Provides information about the specified custom vocabulary filter.</p> <p>To get a list of your custom vocabulary filters, use the operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.GetVocabularyFilter"
						}
					}
				},
				{
					"name": "List Call Analytics Categories",
					"value": "List Call Analytics Categories",
					"action": "List Call Analytics Categories",
					"description": "<p>Provides a list of Call Analytics categories, including all rules that make up each category.</p> <p>To get detailed information about a specific Call Analytics category, use the operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.ListCallAnalyticsCategories"
						}
					}
				},
				{
					"name": "List Call Analytics Jobs",
					"value": "List Call Analytics Jobs",
					"action": "List Call Analytics Jobs",
					"description": "<p>Provides a list of Call Analytics jobs that match the specified criteria. If no criteria are specified, all Call Analytics jobs are returned.</p> <p>To get detailed information about a specific Call Analytics job, use the operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.ListCallAnalyticsJobs"
						}
					}
				},
				{
					"name": "List Language Models",
					"value": "List Language Models",
					"action": "List Language Models",
					"description": "<p>Provides a list of custom language models that match the specified criteria. If no criteria are specified, all custom language models are returned.</p> <p>To get detailed information about a specific custom language model, use the operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.ListLanguageModels"
						}
					}
				},
				{
					"name": "List Medical Transcription Jobs",
					"value": "List Medical Transcription Jobs",
					"action": "List Medical Transcription Jobs",
					"description": "<p>Provides a list of medical transcription jobs that match the specified criteria. If no criteria are specified, all medical transcription jobs are returned.</p> <p>To get detailed information about a specific medical transcription job, use the operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs"
						}
					}
				},
				{
					"name": "List Medical Vocabularies",
					"value": "List Medical Vocabularies",
					"action": "List Medical Vocabularies",
					"description": "<p>Provides a list of custom medical vocabularies that match the specified criteria. If no criteria are specified, all custom medical vocabularies are returned.</p> <p>To get detailed information about a specific custom medical vocabulary, use the operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.ListMedicalVocabularies"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "<p>Lists all tags associated with the specified transcription job, vocabulary, model, or resource.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html\">Tagging resources</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.ListTagsForResource"
						}
					}
				},
				{
					"name": "List Transcription Jobs",
					"value": "List Transcription Jobs",
					"action": "List Transcription Jobs",
					"description": "<p>Provides a list of transcription jobs that match the specified criteria. If no criteria are specified, all transcription jobs are returned.</p> <p>To get detailed information about a specific transcription job, use the operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.ListTranscriptionJobs"
						}
					}
				},
				{
					"name": "List Vocabularies",
					"value": "List Vocabularies",
					"action": "List Vocabularies",
					"description": "<p>Provides a list of custom vocabularies that match the specified criteria. If no criteria are specified, all custom vocabularies are returned.</p> <p>To get detailed information about a specific custom vocabulary, use the operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.ListVocabularies"
						}
					}
				},
				{
					"name": "List Vocabulary Filters",
					"value": "List Vocabulary Filters",
					"action": "List Vocabulary Filters",
					"description": "<p>Provides a list of custom vocabulary filters that match the specified criteria. If no criteria are specified, all custom vocabularies are returned.</p> <p>To get detailed information about a specific custom vocabulary filter, use the operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.ListVocabularyFilters"
						}
					}
				},
				{
					"name": "Start Call Analytics Job",
					"value": "Start Call Analytics Job",
					"action": "Start Call Analytics Job",
					"description": "<p>Transcribes the audio from a customer service call and applies any additional Request Parameters you choose to include in your request.</p> <p>In addition to many standard transcription features, Call Analytics provides you with call characteristics, call summarization, speaker sentiment, and optional redaction of your text transcript and your audio file. You can also apply custom categories to flag specified conditions. To learn more about these features and insights, refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/call-analytics.html\">Analyzing call center audio with Call Analytics</a>.</p> <p>If you want to apply categories to your Call Analytics job, you must create them before submitting your job request. Categories cannot be retroactively applied to a job. To create a new category, use the operation. To learn more about Call Analytics categories, see <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-batch.html\">Creating categories for post-call transcriptions</a> and <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-stream.html\">Creating categories for real-time transcriptions</a>.</p> <p>To make a <code>StartCallAnalyticsJob</code> request, you must first upload your media file into an Amazon S3 bucket; you can then specify the Amazon S3 location of the file using the <code>Media</code> parameter.</p> <p>Note that job queuing is enabled by default for Call Analytics jobs.</p> <p>You must include the following parameters in your <code>StartCallAnalyticsJob</code> request:</p> <ul> <li> <p> <code>region</code>: The Amazon Web Services Region where you are making your request. For a list of Amazon Web Services Regions supported with Amazon Transcribe, refer to <a href=\"https://docs.aws.amazon.com/general/latest/gr/transcribe.html\">Amazon Transcribe endpoints and quotas</a>.</p> </li> <li> <p> <code>CallAnalyticsJobName</code>: A custom name that you create for your transcription job that's unique within your Amazon Web Services account.</p> </li> <li> <p> <code>DataAccessRoleArn</code>: The Amazon Resource Name (ARN) of an IAM role that has permissions to access the Amazon S3 bucket that contains your input files.</p> </li> <li> <p> <code>Media</code> (<code>MediaFileUri</code> or <code>RedactedMediaFileUri</code>): The Amazon S3 location of your media file.</p> </li> </ul> <note> <p>With Call Analytics, you can redact the audio contained in your media file by including <code>RedactedMediaFileUri</code>, instead of <code>MediaFileUri</code>, to specify the location of your input audio. If you choose to redact your audio, you can find your redacted media at the location specified in the <code>RedactedMediaFileUri</code> field of your response.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.StartCallAnalyticsJob"
						}
					}
				},
				{
					"name": "Start Medical Transcription Job",
					"value": "Start Medical Transcription Job",
					"action": "Start Medical Transcription Job",
					"description": "<p>Transcribes the audio from a medical dictation or conversation and applies any additional Request Parameters you choose to include in your request.</p> <p>In addition to many standard transcription features, Amazon Transcribe Medical provides you with a robust medical vocabulary and, optionally, content identification, which adds flags to personal health information (PHI). To learn more about these features, refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/how-it-works-med.html\">How Amazon Transcribe Medical works</a>.</p> <p>To make a <code>StartMedicalTranscriptionJob</code> request, you must first upload your media file into an Amazon S3 bucket; you can then specify the S3 location of the file using the <code>Media</code> parameter.</p> <p>You must include the following parameters in your <code>StartMedicalTranscriptionJob</code> request:</p> <ul> <li> <p> <code>region</code>: The Amazon Web Services Region where you are making your request. For a list of Amazon Web Services Regions supported with Amazon Transcribe, refer to <a href=\"https://docs.aws.amazon.com/general/latest/gr/transcribe.html\">Amazon Transcribe endpoints and quotas</a>.</p> </li> <li> <p> <code>MedicalTranscriptionJobName</code>: A custom name you create for your transcription job that is unique within your Amazon Web Services account.</p> </li> <li> <p> <code>Media</code> (<code>MediaFileUri</code>): The Amazon S3 location of your media file.</p> </li> <li> <p> <code>LanguageCode</code>: This must be <code>en-US</code>.</p> </li> <li> <p> <code>OutputBucketName</code>: The Amazon S3 bucket where you want your transcript stored. If you want your output stored in a sub-folder of this bucket, you must also include <code>OutputKey</code>.</p> </li> <li> <p> <code>Specialty</code>: This must be <code>PRIMARYCARE</code>.</p> </li> <li> <p> <code>Type</code>: Choose whether your audio is a conversation or a dictation.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob"
						}
					}
				},
				{
					"name": "Start Transcription Job",
					"value": "Start Transcription Job",
					"action": "Start Transcription Job",
					"description": "<p>Transcribes the audio from a media file and applies any additional Request Parameters you choose to include in your request.</p> <p>To make a <code>StartTranscriptionJob</code> request, you must first upload your media file into an Amazon S3 bucket; you can then specify the Amazon S3 location of the file using the <code>Media</code> parameter.</p> <p>You must include the following parameters in your <code>StartTranscriptionJob</code> request:</p> <ul> <li> <p> <code>region</code>: The Amazon Web Services Region where you are making your request. For a list of Amazon Web Services Regions supported with Amazon Transcribe, refer to <a href=\"https://docs.aws.amazon.com/general/latest/gr/transcribe.html\">Amazon Transcribe endpoints and quotas</a>.</p> </li> <li> <p> <code>TranscriptionJobName</code>: A custom name you create for your transcription job that is unique within your Amazon Web Services account.</p> </li> <li> <p> <code>Media</code> (<code>MediaFileUri</code>): The Amazon S3 location of your media file.</p> </li> <li> <p>One of <code>LanguageCode</code>, <code>IdentifyLanguage</code>, or <code>IdentifyMultipleLanguages</code>: If you know the language of your media file, specify it using the <code>LanguageCode</code> parameter; you can find all valid language codes in the <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html\">Supported languages</a> table. If you don't know the languages spoken in your media, use either <code>IdentifyLanguage</code> or <code>IdentifyMultipleLanguages</code> and let Amazon Transcribe identify the languages for you.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.StartTranscriptionJob"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "<p>Adds one or more custom tags, each in the form of a key:value pair, to the specified resource.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html\">Tagging resources</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.TagResource"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "<p>Removes the specified tags from the specified Amazon Transcribe resource.</p> <p>If you include <code>UntagResource</code> in your request, you must also include <code>ResourceArn</code> and <code>TagKeys</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.UntagResource"
						}
					}
				},
				{
					"name": "Update Call Analytics Category",
					"value": "Update Call Analytics Category",
					"action": "Update Call Analytics Category",
					"description": "<p>Updates the specified Call Analytics category with new rules. Note that the <code>UpdateCallAnalyticsCategory</code> operation overwrites all existing rules contained in the specified category. You cannot append additional rules onto an existing category.</p> <p>To create a new category, see .</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory"
						}
					}
				},
				{
					"name": "Update Medical Vocabulary",
					"value": "Update Medical Vocabulary",
					"action": "Update Medical Vocabulary",
					"description": "Updates an existing custom medical vocabulary with new values. This operation overwrites all existing information with your new values; you cannot append new terms onto an existing custom vocabulary.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.UpdateMedicalVocabulary"
						}
					}
				},
				{
					"name": "Update Vocabulary",
					"value": "Update Vocabulary",
					"action": "Update Vocabulary",
					"description": "Updates an existing custom vocabulary with new values. This operation overwrites all existing information with your new values; you cannot append new terms onto an existing custom vocabulary.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.UpdateVocabulary"
						}
					}
				},
				{
					"name": "Update Vocabulary Filter",
					"value": "Update Vocabulary Filter",
					"action": "Update Vocabulary Filter",
					"description": "Updates an existing custom vocabulary filter with a new list of words. The new list you provide overwrites all previous entries; you cannot append new terms onto an existing custom vocabulary filter.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Transcribe.UpdateVocabularyFilter"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call Analytics Category"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.CreateCallAnalyticsCategory",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Create Call Analytics Category",
					"value": "Transcribe.CreateCallAnalyticsCategory"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call Analytics Category"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Category Name",
			"name": "CategoryName",
			"type": "string",
			"default": "",
			"description": "<p>A unique name, chosen by you, for your Call Analytics category. It's helpful to use a detailed naming system that will make sense to you in the future. For example, it's better to use <code>sentiment-positive-last30seconds</code> for a category over a generic name like <code>test-category</code>.</p> <p>Category names are case sensitive.</p>",
			"routing": {
				"send": {
					"property": "CategoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call Analytics Category"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rules",
			"name": "Rules",
			"type": "json",
			"default": "[\n  {\n    \"NonTalkTimeFilter\": {\n      \"Threshold\": {},\n      \"AbsoluteTimeRange\": {},\n      \"RelativeTimeRange\": {},\n      \"Negate\": {}\n    },\n    \"InterruptionFilter\": {},\n    \"TranscriptFilter\": {},\n    \"SentimentFilter\": {}\n  }\n]",
			"description": "Rules define a Call Analytics category. When creating a new category, you must create between 1 and 20 rules for that category. For each rule, you specify a filter you want applied to the attributes of a call. For example, you can choose a sentiment filter that detects if a customer's sentiment was positive during the last 30 seconds of the call.",
			"routing": {
				"send": {
					"property": "Rules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call Analytics Category"
					]
				}
			}
		},
		{
			"displayName": "Input Type",
			"name": "InputType",
			"type": "options",
			"default": "REAL_TIME",
			"description": "<p>Choose whether you want to create a real-time or a post-call category for your Call Analytics transcription.</p> <p>Specifying <code>POST_CALL</code> assigns your category to post-call transcriptions; categories with this input type cannot be applied to streaming (real-time) transcriptions.</p> <p>Specifying <code>REAL_TIME</code> assigns your category to streaming transcriptions; categories with this input type cannot be applied to post-call transcriptions.</p> <p>If you do not include <code>InputType</code>, your category is created as a post-call category by default.</p>",
			"options": [
				{
					"name": "REAL TIME",
					"value": "REAL_TIME"
				},
				{
					"name": "POST CALL",
					"value": "POST_CALL"
				}
			],
			"routing": {
				"send": {
					"property": "InputType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call Analytics Category"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call Analytics Category"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.CreateLanguageModel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Language Model"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.CreateLanguageModel",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Create Language Model",
					"value": "Transcribe.CreateLanguageModel"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Language Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "en-US",
			"description": "<p>The language code that represents the language of your model. Each custom language model must contain terms in only one language, and the language you select for your custom language model must match the language of your training and tuning data.</p> <p>For a list of supported languages and their associated language codes, refer to the <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html\">Supported languages</a> table. Note that US English (<code>en-US</code>) is the only language supported with Amazon Transcribe Medical.</p> <p>A custom language model can only be used to transcribe files in the same language as the model. For example, if you create a custom language model using US English (<code>en-US</code>), you can only apply this model to files that contain English audio.</p>",
			"options": [
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Language Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Base Model Name",
			"name": "BaseModelName",
			"type": "options",
			"default": "NarrowBand",
			"description": "<p>The Amazon Transcribe standard language model, or base model, used to create your custom language model. Amazon Transcribe offers two options for base models: Wideband and Narrowband.</p> <p>If the audio you want to transcribe has a sample rate of 16,000 Hz or greater, choose <code>WideBand</code>. To transcribe audio with a sample rate less than 16,000 Hz, choose <code>NarrowBand</code>.</p>",
			"options": [
				{
					"name": "Narrow Band",
					"value": "NarrowBand"
				},
				{
					"name": "Wide Band",
					"value": "WideBand"
				}
			],
			"routing": {
				"send": {
					"property": "BaseModelName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Language Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Name",
			"name": "ModelName",
			"type": "string",
			"default": "",
			"description": "<p>A unique name, chosen by you, for your custom language model.</p> <p>This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account. If you try to create a new custom language model with the same name as an existing custom language model, you get a <code>ConflictException</code> error.</p>",
			"routing": {
				"send": {
					"property": "ModelName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Language Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input Data Config",
			"name": "InputDataConfig",
			"type": "json",
			"default": "{\n  \"TuningDataS3Uri\": {},\n  \"DataAccessRoleArn\": {}\n}",
			"description": "<p>Contains the Amazon S3 location of the training data you want to use to create a new custom language model, and permissions to access this location.</p> <p>When using <code>InputDataConfig</code>, you must include these sub-parameters: <code>S3Uri</code>, which is the Amazon S3 location of your training data, and <code>DataAccessRoleArn</code>, which is the Amazon Resource Name (ARN) of the role that has permission to access your specified Amazon S3 location. You can optionally include <code>TuningDataS3Uri</code>, which is the Amazon S3 location of your tuning data. If you specify different Amazon S3 locations for training and tuning data, the ARN you use must have permissions to access both locations.</p>",
			"routing": {
				"send": {
					"property": "InputDataConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Language Model"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>Adds one or more custom tags, each in the form of a key:value pair, to a new custom language model at the time you create this new model.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html\">Tagging resources</a>.</p>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Language Model"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Language Model"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.CreateMedicalVocabulary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Medical Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.CreateMedicalVocabulary",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Create Medical Vocabulary",
					"value": "Transcribe.CreateMedicalVocabulary"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Medical Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vocabulary Name",
			"name": "VocabularyName",
			"type": "string",
			"default": "",
			"description": "<p>A unique name, chosen by you, for your new custom medical vocabulary.</p> <p>This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account. If you try to create a new custom medical vocabulary with the same name as an existing custom medical vocabulary, you get a <code>ConflictException</code> error.</p>",
			"routing": {
				"send": {
					"property": "VocabularyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Medical Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "af-ZA",
			"description": "The language code that represents the language of the entries in your custom vocabulary. US English (<code>en-US</code>) is the only language supported with Amazon Transcribe Medical.",
			"options": [
				{
					"name": "Af ZA",
					"value": "af-ZA"
				},
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "Ar SA",
					"value": "ar-SA"
				},
				{
					"name": "Da DK",
					"value": "da-DK"
				},
				{
					"name": "De CH",
					"value": "de-CH"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "En AB",
					"value": "en-AB"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En IE",
					"value": "en-IE"
				},
				{
					"name": "En IN",
					"value": "en-IN"
				},
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "En WL",
					"value": "en-WL"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "Fa IR",
					"value": "fa-IR"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "He IL",
					"value": "he-IL"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "ID ID",
					"value": "id-ID"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Ms MY",
					"value": "ms-MY"
				},
				{
					"name": "Nl NL",
					"value": "nl-NL"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Ru RU",
					"value": "ru-RU"
				},
				{
					"name": "Ta IN",
					"value": "ta-IN"
				},
				{
					"name": "Te IN",
					"value": "te-IN"
				},
				{
					"name": "Tr TR",
					"value": "tr-TR"
				},
				{
					"name": "Zh CN",
					"value": "zh-CN"
				},
				{
					"name": "Zh TW",
					"value": "zh-TW"
				},
				{
					"name": "Th TH",
					"value": "th-TH"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "Vi VN",
					"value": "vi-VN"
				},
				{
					"name": "Sv SE",
					"value": "sv-SE"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Medical Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vocabulary File Uri",
			"name": "VocabularyFileUri",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon S3 location (URI) of the text file that contains your custom medical vocabulary. The URI must be in the same Amazon Web Services Region as the resource you're calling.</p> <p>Here's an example URI path: <code>s3://DOC-EXAMPLE-BUCKET/my-vocab-file.txt</code> </p>",
			"routing": {
				"send": {
					"property": "VocabularyFileUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Medical Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>Adds one or more custom tags, each in the form of a key:value pair, to a new custom medical vocabulary at the time you create this new custom vocabulary.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html\">Tagging resources</a>.</p>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Medical Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Medical Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.CreateVocabulary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.CreateVocabulary",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Create Vocabulary",
					"value": "Transcribe.CreateVocabulary"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vocabulary Name",
			"name": "VocabularyName",
			"type": "string",
			"default": "",
			"description": "<p>A unique name, chosen by you, for your new custom vocabulary.</p> <p>This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account. If you try to create a new custom vocabulary with the same name as an existing custom vocabulary, you get a <code>ConflictException</code> error.</p>",
			"routing": {
				"send": {
					"property": "VocabularyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "af-ZA",
			"description": "<p>The language code that represents the language of the entries in your custom vocabulary. Each custom vocabulary must contain terms in only one language.</p> <p>A custom vocabulary can only be used to transcribe files in the same language as the custom vocabulary. For example, if you create a custom vocabulary using US English (<code>en-US</code>), you can only apply this custom vocabulary to files that contain English audio.</p> <p>For a list of supported languages and their associated language codes, refer to the <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html\">Supported languages</a> table.</p>",
			"options": [
				{
					"name": "Af ZA",
					"value": "af-ZA"
				},
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "Ar SA",
					"value": "ar-SA"
				},
				{
					"name": "Da DK",
					"value": "da-DK"
				},
				{
					"name": "De CH",
					"value": "de-CH"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "En AB",
					"value": "en-AB"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En IE",
					"value": "en-IE"
				},
				{
					"name": "En IN",
					"value": "en-IN"
				},
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "En WL",
					"value": "en-WL"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "Fa IR",
					"value": "fa-IR"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "He IL",
					"value": "he-IL"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "ID ID",
					"value": "id-ID"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Ms MY",
					"value": "ms-MY"
				},
				{
					"name": "Nl NL",
					"value": "nl-NL"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Ru RU",
					"value": "ru-RU"
				},
				{
					"name": "Ta IN",
					"value": "ta-IN"
				},
				{
					"name": "Te IN",
					"value": "te-IN"
				},
				{
					"name": "Tr TR",
					"value": "tr-TR"
				},
				{
					"name": "Zh CN",
					"value": "zh-CN"
				},
				{
					"name": "Zh TW",
					"value": "zh-TW"
				},
				{
					"name": "Th TH",
					"value": "th-TH"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "Vi VN",
					"value": "vi-VN"
				},
				{
					"name": "Sv SE",
					"value": "sv-SE"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Phrases",
			"name": "Phrases",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>Use this parameter if you want to create your custom vocabulary by including all desired terms, as comma-separated values, within your request. The other option for creating your custom vocabulary is to save your entries in a text file and upload them to an Amazon S3 bucket, then specify the location of your file using the <code>VocabularyFileUri</code> parameter.</p> <p>Note that if you include <code>Phrases</code> in your request, you cannot use <code>VocabularyFileUri</code>; you must choose one or the other.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary filter request fails. Refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html\">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p>",
			"routing": {
				"send": {
					"property": "Phrases",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Vocabulary File Uri",
			"name": "VocabularyFileUri",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon S3 location of the text file that contains your custom vocabulary. The URI must be located in the same Amazon Web Services Region as the resource you're calling.</p> <p>Here's an example URI path: <code>s3://DOC-EXAMPLE-BUCKET/my-vocab-file.txt</code> </p> <p>Note that if you include <code>VocabularyFileUri</code> in your request, you cannot use the <code>Phrases</code> flag; you must choose one or the other.</p>",
			"routing": {
				"send": {
					"property": "VocabularyFileUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>Adds one or more custom tags, each in the form of a key:value pair, to a new custom vocabulary at the time you create this new custom vocabulary.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html\">Tagging resources</a>.</p>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Data Access Role Arn",
			"name": "DataAccessRoleArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of an IAM role that has permissions to access the Amazon S3 bucket that contains your input files (in this case, your custom vocabulary). If the role that you specify doesn’t have the appropriate permissions to access the specified Amazon S3 location, your request fails.</p> <p>IAM role ARNs have the format <code>arn:partition:iam::account:role/role-name-with-path</code>. For example: <code>arn:aws:iam::111122223333:role/Admin</code>.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns\">IAM ARNs</a>.</p>",
			"routing": {
				"send": {
					"property": "DataAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.CreateVocabularyFilter",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.CreateVocabularyFilter",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Create Vocabulary Filter",
					"value": "Transcribe.CreateVocabularyFilter"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary Filter"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vocabulary Filter Name",
			"name": "VocabularyFilterName",
			"type": "string",
			"default": "",
			"description": "<p>A unique name, chosen by you, for your new custom vocabulary filter.</p> <p>This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account. If you try to create a new custom vocabulary filter with the same name as an existing custom vocabulary filter, you get a <code>ConflictException</code> error.</p>",
			"routing": {
				"send": {
					"property": "VocabularyFilterName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary Filter"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "af-ZA",
			"description": "<p>The language code that represents the language of the entries in your vocabulary filter. Each custom vocabulary filter must contain terms in only one language.</p> <p>A custom vocabulary filter can only be used to transcribe files in the same language as the filter. For example, if you create a custom vocabulary filter using US English (<code>en-US</code>), you can only apply this filter to files that contain English audio.</p> <p>For a list of supported languages and their associated language codes, refer to the <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html\">Supported languages</a> table.</p>",
			"options": [
				{
					"name": "Af ZA",
					"value": "af-ZA"
				},
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "Ar SA",
					"value": "ar-SA"
				},
				{
					"name": "Da DK",
					"value": "da-DK"
				},
				{
					"name": "De CH",
					"value": "de-CH"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "En AB",
					"value": "en-AB"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En IE",
					"value": "en-IE"
				},
				{
					"name": "En IN",
					"value": "en-IN"
				},
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "En WL",
					"value": "en-WL"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "Fa IR",
					"value": "fa-IR"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "He IL",
					"value": "he-IL"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "ID ID",
					"value": "id-ID"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Ms MY",
					"value": "ms-MY"
				},
				{
					"name": "Nl NL",
					"value": "nl-NL"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Ru RU",
					"value": "ru-RU"
				},
				{
					"name": "Ta IN",
					"value": "ta-IN"
				},
				{
					"name": "Te IN",
					"value": "te-IN"
				},
				{
					"name": "Tr TR",
					"value": "tr-TR"
				},
				{
					"name": "Zh CN",
					"value": "zh-CN"
				},
				{
					"name": "Zh TW",
					"value": "zh-TW"
				},
				{
					"name": "Th TH",
					"value": "th-TH"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "Vi VN",
					"value": "vi-VN"
				},
				{
					"name": "Sv SE",
					"value": "sv-SE"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "Words",
			"name": "Words",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>Use this parameter if you want to create your custom vocabulary filter by including all desired terms, as comma-separated values, within your request. The other option for creating your vocabulary filter is to save your entries in a text file and upload them to an Amazon S3 bucket, then specify the location of your file using the <code>VocabularyFilterFileUri</code> parameter.</p> <p>Note that if you include <code>Words</code> in your request, you cannot use <code>VocabularyFilterFileUri</code>; you must choose one or the other.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary filter request fails. Refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html\">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p>",
			"routing": {
				"send": {
					"property": "Words",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "Vocabulary Filter File Uri",
			"name": "VocabularyFilterFileUri",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon S3 location of the text file that contains your custom vocabulary filter terms. The URI must be located in the same Amazon Web Services Region as the resource you're calling.</p> <p>Here's an example URI path: <code>s3://DOC-EXAMPLE-BUCKET/my-vocab-filter-file.txt</code> </p> <p>Note that if you include <code>VocabularyFilterFileUri</code> in your request, you cannot use <code>Words</code>; you must choose one or the other.</p>",
			"routing": {
				"send": {
					"property": "VocabularyFilterFileUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>Adds one or more custom tags, each in the form of a key:value pair, to a new custom vocabulary filter at the time you create this new vocabulary filter.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html\">Tagging resources</a>.</p>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "Data Access Role Arn",
			"name": "DataAccessRoleArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of an IAM role that has permissions to access the Amazon S3 bucket that contains your input files (in this case, your custom vocabulary filter). If the role that you specify doesn’t have the appropriate permissions to access the specified Amazon S3 location, your request fails.</p> <p>IAM role ARNs have the format <code>arn:partition:iam::account:role/role-name-with-path</code>. For example: <code>arn:aws:iam::111122223333:role/Admin</code>.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns\">IAM ARNs</a>.</p>",
			"routing": {
				"send": {
					"property": "DataAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Analytics Category"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.DeleteCallAnalyticsCategory",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Delete Call Analytics Category",
					"value": "Transcribe.DeleteCallAnalyticsCategory"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Analytics Category"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Category Name",
			"name": "CategoryName",
			"type": "string",
			"default": "",
			"description": "The name of the Call Analytics category you want to delete. Category names are case sensitive.",
			"routing": {
				"send": {
					"property": "CategoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Analytics Category"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Analytics Category"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Analytics Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.DeleteCallAnalyticsJob",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Delete Call Analytics Job",
					"value": "Transcribe.DeleteCallAnalyticsJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Analytics Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Call Analytics Job Name",
			"name": "CallAnalyticsJobName",
			"type": "string",
			"default": "",
			"description": "The name of the Call Analytics job you want to delete. Job names are case sensitive.",
			"routing": {
				"send": {
					"property": "CallAnalyticsJobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Analytics Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Analytics Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.DeleteLanguageModel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Language Model"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.DeleteLanguageModel",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Delete Language Model",
					"value": "Transcribe.DeleteLanguageModel"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Language Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Name",
			"name": "ModelName",
			"type": "string",
			"default": "",
			"description": "The name of the custom language model you want to delete. Model names are case sensitive.",
			"routing": {
				"send": {
					"property": "ModelName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Language Model"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Language Model"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.DeleteMedicalTranscriptionJob",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Delete Medical Transcription Job",
					"value": "Transcribe.DeleteMedicalTranscriptionJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Medical Transcription Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Medical Transcription Job Name",
			"name": "MedicalTranscriptionJobName",
			"type": "string",
			"default": "",
			"description": "The name of the medical transcription job you want to delete. Job names are case sensitive.",
			"routing": {
				"send": {
					"property": "MedicalTranscriptionJobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.DeleteMedicalVocabulary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Medical Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.DeleteMedicalVocabulary",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Delete Medical Vocabulary",
					"value": "Transcribe.DeleteMedicalVocabulary"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Medical Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vocabulary Name",
			"name": "VocabularyName",
			"type": "string",
			"default": "",
			"description": "The name of the custom medical vocabulary you want to delete. Custom medical vocabulary names are case sensitive.",
			"routing": {
				"send": {
					"property": "VocabularyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Medical Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Medical Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.DeleteTranscriptionJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.DeleteTranscriptionJob",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Delete Transcription Job",
					"value": "Transcribe.DeleteTranscriptionJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Transcription Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transcription Job Name",
			"name": "TranscriptionJobName",
			"type": "string",
			"default": "",
			"description": "The name of the transcription job you want to delete. Job names are case sensitive.",
			"routing": {
				"send": {
					"property": "TranscriptionJobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.DeleteVocabulary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.DeleteVocabulary",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Delete Vocabulary",
					"value": "Transcribe.DeleteVocabulary"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vocabulary Name",
			"name": "VocabularyName",
			"type": "string",
			"default": "",
			"description": "The name of the custom vocabulary you want to delete. Custom vocabulary names are case sensitive.",
			"routing": {
				"send": {
					"property": "VocabularyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.DeleteVocabularyFilter",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.DeleteVocabularyFilter",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Delete Vocabulary Filter",
					"value": "Transcribe.DeleteVocabularyFilter"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vocabulary Filter"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vocabulary Filter Name",
			"name": "VocabularyFilterName",
			"type": "string",
			"default": "",
			"description": "The name of the custom vocabulary filter you want to delete. Custom vocabulary filter names are case sensitive.",
			"routing": {
				"send": {
					"property": "VocabularyFilterName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.DescribeLanguageModel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Language Model"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.DescribeLanguageModel",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Describe Language Model",
					"value": "Transcribe.DescribeLanguageModel"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Language Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model Name",
			"name": "ModelName",
			"type": "string",
			"default": "",
			"description": "The name of the custom language model you want information about. Model names are case sensitive.",
			"routing": {
				"send": {
					"property": "ModelName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Language Model"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Language Model"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.GetCallAnalyticsCategory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Call Analytics Category"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.GetCallAnalyticsCategory",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Get Call Analytics Category",
					"value": "Transcribe.GetCallAnalyticsCategory"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Call Analytics Category"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Category Name",
			"name": "CategoryName",
			"type": "string",
			"default": "",
			"description": "The name of the Call Analytics category you want information about. Category names are case sensitive.",
			"routing": {
				"send": {
					"property": "CategoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Call Analytics Category"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Call Analytics Category"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.GetCallAnalyticsJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Call Analytics Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.GetCallAnalyticsJob",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Get Call Analytics Job",
					"value": "Transcribe.GetCallAnalyticsJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Call Analytics Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Call Analytics Job Name",
			"name": "CallAnalyticsJobName",
			"type": "string",
			"default": "",
			"description": "The name of the Call Analytics job you want information about. Job names are case sensitive.",
			"routing": {
				"send": {
					"property": "CallAnalyticsJobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Call Analytics Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Call Analytics Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.GetMedicalTranscriptionJob",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Get Medical Transcription Job",
					"value": "Transcribe.GetMedicalTranscriptionJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Medical Transcription Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Medical Transcription Job Name",
			"name": "MedicalTranscriptionJobName",
			"type": "string",
			"default": "",
			"description": "The name of the medical transcription job you want information about. Job names are case sensitive.",
			"routing": {
				"send": {
					"property": "MedicalTranscriptionJobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.GetMedicalVocabulary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Medical Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.GetMedicalVocabulary",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Get Medical Vocabulary",
					"value": "Transcribe.GetMedicalVocabulary"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Medical Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vocabulary Name",
			"name": "VocabularyName",
			"type": "string",
			"default": "",
			"description": "The name of the custom medical vocabulary you want information about. Custom medical vocabulary names are case sensitive.",
			"routing": {
				"send": {
					"property": "VocabularyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Medical Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Medical Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.GetTranscriptionJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.GetTranscriptionJob",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Get Transcription Job",
					"value": "Transcribe.GetTranscriptionJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Transcription Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transcription Job Name",
			"name": "TranscriptionJobName",
			"type": "string",
			"default": "",
			"description": "The name of the transcription job you want information about. Job names are case sensitive.",
			"routing": {
				"send": {
					"property": "TranscriptionJobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.GetVocabulary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.GetVocabulary",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Get Vocabulary",
					"value": "Transcribe.GetVocabulary"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vocabulary Name",
			"name": "VocabularyName",
			"type": "string",
			"default": "",
			"description": "The name of the custom vocabulary you want information about. Custom vocabulary names are case sensitive.",
			"routing": {
				"send": {
					"property": "VocabularyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.GetVocabularyFilter",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.GetVocabularyFilter",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Get Vocabulary Filter",
					"value": "Transcribe.GetVocabularyFilter"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Vocabulary Filter"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vocabulary Filter Name",
			"name": "VocabularyFilterName",
			"type": "string",
			"default": "",
			"description": "The name of the custom vocabulary filter you want information about. Custom vocabulary filter names are case sensitive.",
			"routing": {
				"send": {
					"property": "VocabularyFilterName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.ListCallAnalyticsCategories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Categories"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Categories"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Categories"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.ListCallAnalyticsCategories",
			"type": "options",
			"options": [
				{
					"name": "Transcribe List Call Analytics Categories",
					"value": "Transcribe.ListCallAnalyticsCategories"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Categories"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If your <code>ListCallAnalyticsCategories</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Categories"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of Call Analytics categories to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Categories"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Categories"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.ListCallAnalyticsJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.ListCallAnalyticsJobs",
			"type": "options",
			"options": [
				{
					"name": "Transcribe List Call Analytics Jobs",
					"value": "Transcribe.ListCallAnalyticsJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Jobs"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"type": "options",
			"default": "QUEUED",
			"description": "Returns only Call Analytics jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all Call Analytics jobs are returned.",
			"options": [
				{
					"name": "QUEUED",
					"value": "QUEUED"
				},
				{
					"name": "IN PROGRESS",
					"value": "IN_PROGRESS"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				},
				{
					"name": "COMPLETED",
					"value": "COMPLETED"
				}
			],
			"routing": {
				"send": {
					"property": "Status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Jobs"
					]
				}
			}
		},
		{
			"displayName": "Job Name Contains",
			"name": "JobNameContains",
			"type": "string",
			"default": "",
			"description": "Returns only the Call Analytics jobs that contain the specified string. The search is not case sensitive.",
			"routing": {
				"send": {
					"property": "JobNameContains",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If your <code>ListCallAnalyticsJobs</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of Call Analytics jobs to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Analytics Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.ListLanguageModels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Language Models"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Language Models"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Language Models"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.ListLanguageModels",
			"type": "options",
			"options": [
				{
					"name": "Transcribe List Language Models",
					"value": "Transcribe.ListLanguageModels"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Language Models"
					]
				}
			}
		},
		{
			"displayName": "Status Equals",
			"name": "StatusEquals",
			"type": "options",
			"default": "IN_PROGRESS",
			"description": "Returns only custom language models with the specified status. Language models are ordered by creation date, with the newest model first. If you don't include <code>StatusEquals</code>, all custom language models are returned.",
			"options": [
				{
					"name": "IN PROGRESS",
					"value": "IN_PROGRESS"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				},
				{
					"name": "COMPLETED",
					"value": "COMPLETED"
				}
			],
			"routing": {
				"send": {
					"property": "StatusEquals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Language Models"
					]
				}
			}
		},
		{
			"displayName": "Name Contains",
			"name": "NameContains",
			"type": "string",
			"default": "",
			"description": "Returns only the custom language models that contain the specified string. The search is not case sensitive.",
			"routing": {
				"send": {
					"property": "NameContains",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Language Models"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If your <code>ListLanguageModels</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Language Models"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of custom language models to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Language Models"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Language Models"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.ListMedicalTranscriptionJobs",
			"type": "options",
			"options": [
				{
					"name": "Transcribe List Medical Transcription Jobs",
					"value": "Transcribe.ListMedicalTranscriptionJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"type": "options",
			"default": "QUEUED",
			"description": "Returns only medical transcription jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all medical transcription jobs are returned.",
			"options": [
				{
					"name": "QUEUED",
					"value": "QUEUED"
				},
				{
					"name": "IN PROGRESS",
					"value": "IN_PROGRESS"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				},
				{
					"name": "COMPLETED",
					"value": "COMPLETED"
				}
			],
			"routing": {
				"send": {
					"property": "Status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "Job Name Contains",
			"name": "JobNameContains",
			"type": "string",
			"default": "",
			"description": "Returns only the medical transcription jobs that contain the specified string. The search is not case sensitive.",
			"routing": {
				"send": {
					"property": "JobNameContains",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If your <code>ListMedicalTranscriptionJobs</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of medical transcription jobs to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.ListMedicalVocabularies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.ListMedicalVocabularies",
			"type": "options",
			"options": [
				{
					"name": "Transcribe List Medical Vocabularies",
					"value": "Transcribe.ListMedicalVocabularies"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If your <code>ListMedicalVocabularies</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of custom medical vocabularies to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "State Equals",
			"name": "StateEquals",
			"type": "options",
			"default": "PENDING",
			"description": "Returns only custom medical vocabularies with the specified state. Custom vocabularies are ordered by creation date, with the newest vocabulary first. If you don't include <code>StateEquals</code>, all custom medical vocabularies are returned.",
			"options": [
				{
					"name": "PENDING",
					"value": "PENDING"
				},
				{
					"name": "READY",
					"value": "READY"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				}
			],
			"routing": {
				"send": {
					"property": "StateEquals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Name Contains",
			"name": "NameContains",
			"type": "string",
			"default": "",
			"description": "Returns only the custom medical vocabularies that contain the specified string. The search is not case sensitive.",
			"routing": {
				"send": {
					"property": "NameContains",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Medical Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Transcribe List Tags For Resource",
					"value": "Transcribe.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "<p>Returns a list of all tags associated with the specified Amazon Resource Name (ARN). ARNs have the format <code>arn:partition:service:region:account-id:resource-type/resource-id</code>.</p> <p>For example, <code>arn:aws:transcribe:us-west-2:111122223333:transcription-job/transcription-job-name</code>.</p> <p>Valid values for <code>resource-type</code> are: <code>transcription-job</code>, <code>medical-transcription-job</code>, <code>vocabulary</code>, <code>medical-vocabulary</code>, <code>vocabulary-filter</code>, and <code>language-model</code>.</p>",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.ListTranscriptionJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.ListTranscriptionJobs",
			"type": "options",
			"options": [
				{
					"name": "Transcribe List Transcription Jobs",
					"value": "Transcribe.ListTranscriptionJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"type": "options",
			"default": "QUEUED",
			"description": "Returns only transcription jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all transcription jobs are returned.",
			"options": [
				{
					"name": "QUEUED",
					"value": "QUEUED"
				},
				{
					"name": "IN PROGRESS",
					"value": "IN_PROGRESS"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				},
				{
					"name": "COMPLETED",
					"value": "COMPLETED"
				}
			],
			"routing": {
				"send": {
					"property": "Status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "Job Name Contains",
			"name": "JobNameContains",
			"type": "string",
			"default": "",
			"description": "Returns only the transcription jobs that contain the specified string. The search is not case sensitive.",
			"routing": {
				"send": {
					"property": "JobNameContains",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If your <code>ListTranscriptionJobs</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of transcription jobs to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transcription Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.ListVocabularies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.ListVocabularies",
			"type": "options",
			"options": [
				{
					"name": "Transcribe List Vocabularies",
					"value": "Transcribe.ListVocabularies"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If your <code>ListVocabularies</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of custom vocabularies to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "State Equals",
			"name": "StateEquals",
			"type": "options",
			"default": "PENDING",
			"description": "Returns only custom vocabularies with the specified state. Vocabularies are ordered by creation date, with the newest vocabulary first. If you don't include <code>StateEquals</code>, all custom medical vocabularies are returned.",
			"options": [
				{
					"name": "PENDING",
					"value": "PENDING"
				},
				{
					"name": "READY",
					"value": "READY"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				}
			],
			"routing": {
				"send": {
					"property": "StateEquals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Name Contains",
			"name": "NameContains",
			"type": "string",
			"default": "",
			"description": "Returns only the custom vocabularies that contain the specified string. The search is not case sensitive.",
			"routing": {
				"send": {
					"property": "NameContains",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.ListVocabularyFilters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabulary Filters"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabulary Filters"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabulary Filters"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.ListVocabularyFilters",
			"type": "options",
			"options": [
				{
					"name": "Transcribe List Vocabulary Filters",
					"value": "Transcribe.ListVocabularyFilters"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabulary Filters"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If your <code>ListVocabularyFilters</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabulary Filters"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of custom vocabulary filters to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabulary Filters"
					]
				}
			}
		},
		{
			"displayName": "Name Contains",
			"name": "NameContains",
			"type": "string",
			"default": "",
			"description": "Returns only the custom vocabulary filters that contain the specified string. The search is not case sensitive.",
			"routing": {
				"send": {
					"property": "NameContains",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabulary Filters"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vocabulary Filters"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.StartCallAnalyticsJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Call Analytics Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.StartCallAnalyticsJob",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Start Call Analytics Job",
					"value": "Transcribe.StartCallAnalyticsJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Call Analytics Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Call Analytics Job Name",
			"name": "CallAnalyticsJobName",
			"type": "string",
			"default": "",
			"description": "<p>A unique name, chosen by you, for your Call Analytics job.</p> <p>This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account. If you try to create a new job with the same name as an existing job, you get a <code>ConflictException</code> error.</p>",
			"routing": {
				"send": {
					"property": "CallAnalyticsJobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Call Analytics Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Media",
			"name": "Media",
			"type": "json",
			"default": "{\n  \"RedactedMediaFileUri\": {}\n}",
			"description": "Describes the Amazon S3 location of the media file you want to use in your Call Analytics request.",
			"routing": {
				"send": {
					"property": "Media",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Call Analytics Job"
					]
				}
			}
		},
		{
			"displayName": "Output Location",
			"name": "OutputLocation",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon S3 location where you want your Call Analytics transcription output stored. You can use any of the following formats to specify the output location:</p> <ol> <li> <p>s3://DOC-EXAMPLE-BUCKET</p> </li> <li> <p>s3://DOC-EXAMPLE-BUCKET/my-output-folder/</p> </li> <li> <p>s3://DOC-EXAMPLE-BUCKET/my-output-folder/my-call-analytics-job.json</p> </li> </ol> <p>Unless you specify a file name (option 3), the name of your output file has a default value that matches the name you specified for your transcription job using the <code>CallAnalyticsJobName</code> parameter.</p> <p>You can specify a KMS key to encrypt your output using the <code>OutputEncryptionKMSKeyId</code> parameter. If you don't specify a KMS key, Amazon Transcribe uses the default Amazon S3 key for server-side encryption.</p> <p>If you don't specify <code>OutputLocation</code>, your transcript is placed in a service-managed Amazon S3 bucket and you are provided with a URI to access your transcript.</p>",
			"routing": {
				"send": {
					"property": "OutputLocation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Call Analytics Job"
					]
				}
			}
		},
		{
			"displayName": "Output Encryption KMS Key ID",
			"name": "OutputEncryptionKMSKeyId",
			"type": "string",
			"default": "",
			"description": "<p>The KMS key you want to use to encrypt your Call Analytics output.</p> <p>If using a key located in the <b>current</b> Amazon Web Services account, you can specify your KMS key in one of four ways:</p> <ol> <li> <p>Use the KMS key ID itself. For example, <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use an alias for the KMS key ID. For example, <code>alias/ExampleAlias</code>.</p> </li> <li> <p>Use the Amazon Resource Name (ARN) for the KMS key ID. For example, <code>arn:aws:kms:region:account-ID:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use the ARN for the KMS key alias. For example, <code>arn:aws:kms:region:account-ID:alias/ExampleAlias</code>.</p> </li> </ol> <p>If using a key located in a <b>different</b> Amazon Web Services account than the current Amazon Web Services account, you can specify your KMS key in one of two ways:</p> <ol> <li> <p>Use the ARN for the KMS key ID. For example, <code>arn:aws:kms:region:account-ID:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use the ARN for the KMS key alias. For example, <code>arn:aws:kms:region:account-ID:alias/ExampleAlias</code>.</p> </li> </ol> <p>If you don't specify an encryption key, your output is encrypted with the default Amazon S3 key (SSE-S3).</p> <p>If you specify a KMS key to encrypt your output, you must also specify an output location using the <code>OutputLocation</code> parameter.</p> <p>Note that the role making the request must have permission to use the specified KMS key.</p>",
			"routing": {
				"send": {
					"property": "OutputEncryptionKMSKeyId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Call Analytics Job"
					]
				}
			}
		},
		{
			"displayName": "Data Access Role Arn",
			"name": "DataAccessRoleArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of an IAM role that has permissions to access the Amazon S3 bucket that contains your input files. If the role that you specify doesn’t have the appropriate permissions to access the specified Amazon S3 location, your request fails.</p> <p>IAM role ARNs have the format <code>arn:partition:iam::account:role/role-name-with-path</code>. For example: <code>arn:aws:iam::111122223333:role/Admin</code>.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns\">IAM ARNs</a>.</p>",
			"routing": {
				"send": {
					"property": "DataAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Call Analytics Job"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "Settings",
			"type": "json",
			"default": "{\n  \"VocabularyFilterName\": {},\n  \"VocabularyFilterMethod\": {},\n  \"LanguageModelName\": {},\n  \"ContentRedaction\": {\n    \"RedactionType\": {},\n    \"RedactionOutput\": {},\n    \"PiiEntityTypes\": {}\n  },\n  \"LanguageOptions\": {},\n  \"LanguageIdSettings\": {}\n}",
			"description": "Specify additional optional settings in your request, including content redaction; allows you to apply custom language models, vocabulary filters, and custom vocabularies to your Call Analytics job.",
			"routing": {
				"send": {
					"property": "Settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Call Analytics Job"
					]
				}
			}
		},
		{
			"displayName": "Channel Definitions",
			"name": "ChannelDefinitions",
			"type": "json",
			"default": "[\n  {\n    \"ParticipantRole\": {}\n  }\n]",
			"description": "Makes it possible to specify which speaker is on which channel. For example, if your agent is the first participant to speak, you would set <code>ChannelId</code> to <code>0</code> (to indicate the first channel) and <code>ParticipantRole</code> to <code>AGENT</code> (to indicate that it's the agent speaking).",
			"routing": {
				"send": {
					"property": "ChannelDefinitions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Call Analytics Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Call Analytics Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.StartMedicalTranscriptionJob",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Start Medical Transcription Job",
					"value": "Transcribe.StartMedicalTranscriptionJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Medical Transcription Job Name",
			"name": "MedicalTranscriptionJobName",
			"type": "string",
			"default": "",
			"description": "<p>A unique name, chosen by you, for your medical transcription job. The name that you specify is also used as the default name of your transcription output file. If you want to specify a different name for your transcription output, use the <code>OutputKey</code> parameter.</p> <p>This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account. If you try to create a new job with the same name as an existing job, you get a <code>ConflictException</code> error.</p>",
			"routing": {
				"send": {
					"property": "MedicalTranscriptionJobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "af-ZA",
			"description": "The language code that represents the language spoken in the input media file. US English (<code>en-US</code>) is the only valid value for medical transcription jobs. Any other value you enter for language code results in a <code>BadRequestException</code> error.",
			"options": [
				{
					"name": "Af ZA",
					"value": "af-ZA"
				},
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "Ar SA",
					"value": "ar-SA"
				},
				{
					"name": "Da DK",
					"value": "da-DK"
				},
				{
					"name": "De CH",
					"value": "de-CH"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "En AB",
					"value": "en-AB"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En IE",
					"value": "en-IE"
				},
				{
					"name": "En IN",
					"value": "en-IN"
				},
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "En WL",
					"value": "en-WL"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "Fa IR",
					"value": "fa-IR"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "He IL",
					"value": "he-IL"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "ID ID",
					"value": "id-ID"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Ms MY",
					"value": "ms-MY"
				},
				{
					"name": "Nl NL",
					"value": "nl-NL"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Ru RU",
					"value": "ru-RU"
				},
				{
					"name": "Ta IN",
					"value": "ta-IN"
				},
				{
					"name": "Te IN",
					"value": "te-IN"
				},
				{
					"name": "Tr TR",
					"value": "tr-TR"
				},
				{
					"name": "Zh CN",
					"value": "zh-CN"
				},
				{
					"name": "Zh TW",
					"value": "zh-TW"
				},
				{
					"name": "Th TH",
					"value": "th-TH"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "Vi VN",
					"value": "vi-VN"
				},
				{
					"name": "Sv SE",
					"value": "sv-SE"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Media Sample Rate Hertz",
			"name": "MediaSampleRateHertz",
			"type": "number",
			"default": 0,
			"description": "<p>The sample rate, in hertz, of the audio track in your input media file.</p> <p>If you don't specify the media sample rate, Amazon Transcribe Medical determines it for you. If you specify the sample rate, it must match the rate detected by Amazon Transcribe Medical; if there's a mismatch between the value that you specify and the value detected, your job fails. Therefore, in most cases, it's advised to omit <code>MediaSampleRateHertz</code> and let Amazon Transcribe Medical determine the sample rate.</p>",
			"routing": {
				"send": {
					"property": "MediaSampleRateHertz",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Media Format",
			"name": "MediaFormat",
			"type": "options",
			"default": "mp3",
			"description": "Specify the format of your input media file.",
			"options": [
				{
					"name": "Mp 3",
					"value": "mp3"
				},
				{
					"name": "Mp 4",
					"value": "mp4"
				},
				{
					"name": "Wav",
					"value": "wav"
				},
				{
					"name": "Flac",
					"value": "flac"
				},
				{
					"name": "Ogg",
					"value": "ogg"
				},
				{
					"name": "Amr",
					"value": "amr"
				},
				{
					"name": "Webm",
					"value": "webm"
				}
			],
			"routing": {
				"send": {
					"property": "MediaFormat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Media",
			"name": "Media",
			"type": "json",
			"default": "{\n  \"RedactedMediaFileUri\": {}\n}",
			"description": "<p>Describes the Amazon S3 location of the media file you want to use in your request.</p> <p>For information on supported media formats, refer to the <a href=\"https://docs.aws.amazon.com/APIReference/API_StartTranscriptionJob.html#transcribe-StartTranscriptionJob-request-MediaFormat\">MediaFormat</a> parameter or the <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/how-input.html#how-input-audio\">Media formats</a> section in the Amazon S3 Developer Guide.</p>",
			"routing": {
				"send": {
					"property": "Media",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output Bucket Name",
			"name": "OutputBucketName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the Amazon S3 bucket where you want your medical transcription output stored. Do not include the <code>S3://</code> prefix of the specified bucket.</p> <p>If you want your output to go to a sub-folder of this bucket, specify it using the <code>OutputKey</code> parameter; <code>OutputBucketName</code> only accepts the name of a bucket.</p> <p>For example, if you want your output stored in <code>S3://DOC-EXAMPLE-BUCKET</code>, set <code>OutputBucketName</code> to <code>DOC-EXAMPLE-BUCKET</code>. However, if you want your output stored in <code>S3://DOC-EXAMPLE-BUCKET/test-files/</code>, set <code>OutputBucketName</code> to <code>DOC-EXAMPLE-BUCKET</code> and <code>OutputKey</code> to <code>test-files/</code>.</p> <p>Note that Amazon Transcribe must have permission to use the specified location. You can change Amazon S3 permissions using the <a href=\"https://console.aws.amazon.com/s3\">Amazon Web Services Management Console</a>. See also <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/security_iam_id-based-policy-examples.html#auth-role-iam-user\">Permissions Required for IAM User Roles</a>.</p>",
			"routing": {
				"send": {
					"property": "OutputBucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Output Key",
			"name": "OutputKey",
			"type": "string",
			"default": "",
			"description": "<p>Use in combination with <code>OutputBucketName</code> to specify the output location of your transcript and, optionally, a unique name for your output file. The default name for your transcription output is the same as the name you specified for your medical transcription job (<code>MedicalTranscriptionJobName</code>).</p> <p>Here are some examples of how you can use <code>OutputKey</code>:</p> <ul> <li> <p>If you specify 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code> and 'my-transcript.json' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/my-transcript.json</code>.</p> </li> <li> <p>If you specify 'my-first-transcription' as the <code>MedicalTranscriptionJobName</code>, 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code>, and 'my-transcript' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/my-transcript/my-first-transcription.json</code>.</p> </li> <li> <p>If you specify 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code> and 'test-files/my-transcript.json' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/test-files/my-transcript.json</code>.</p> </li> <li> <p>If you specify 'my-first-transcription' as the <code>MedicalTranscriptionJobName</code>, 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code>, and 'test-files/my-transcript' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/test-files/my-transcript/my-first-transcription.json</code>.</p> </li> </ul> <p>If you specify the name of an Amazon S3 bucket sub-folder that doesn't exist, one is created for you.</p>",
			"routing": {
				"send": {
					"property": "OutputKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Output Encryption KMS Key ID",
			"name": "OutputEncryptionKMSKeyId",
			"type": "string",
			"default": "",
			"description": "<p>The KMS key you want to use to encrypt your medical transcription output.</p> <p>If using a key located in the <b>current</b> Amazon Web Services account, you can specify your KMS key in one of four ways:</p> <ol> <li> <p>Use the KMS key ID itself. For example, <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use an alias for the KMS key ID. For example, <code>alias/ExampleAlias</code>.</p> </li> <li> <p>Use the Amazon Resource Name (ARN) for the KMS key ID. For example, <code>arn:aws:kms:region:account-ID:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use the ARN for the KMS key alias. For example, <code>arn:aws:kms:region:account-ID:alias/ExampleAlias</code>.</p> </li> </ol> <p>If using a key located in a <b>different</b> Amazon Web Services account than the current Amazon Web Services account, you can specify your KMS key in one of two ways:</p> <ol> <li> <p>Use the ARN for the KMS key ID. For example, <code>arn:aws:kms:region:account-ID:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use the ARN for the KMS key alias. For example, <code>arn:aws:kms:region:account-ID:alias/ExampleAlias</code>.</p> </li> </ol> <p>If you don't specify an encryption key, your output is encrypted with the default Amazon S3 key (SSE-S3).</p> <p>If you specify a KMS key to encrypt your output, you must also specify an output location using the <code>OutputLocation</code> parameter.</p> <p>Note that the role making the request must have permission to use the specified KMS key.</p>",
			"routing": {
				"send": {
					"property": "OutputEncryptionKMSKeyId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "KMS Encryption Context",
			"name": "KMSEncryptionContext",
			"type": "json",
			"default": "{}",
			"description": "A map of plain text, non-secret key:value pairs, known as encryption context pairs, that provide an added layer of security for your data. For more information, see <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/key-management.html#kms-context\">KMS encryption context</a> and <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/symmetric-asymmetric.html\">Asymmetric keys in KMS</a>.",
			"routing": {
				"send": {
					"property": "KMSEncryptionContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "Settings",
			"type": "json",
			"default": "{\n  \"MaxSpeakerLabels\": {},\n  \"ChannelIdentification\": {},\n  \"ShowAlternatives\": {},\n  \"MaxAlternatives\": {},\n  \"VocabularyName\": {}\n}",
			"description": "Specify additional optional settings in your request, including channel identification, alternative transcriptions, and speaker partitioning. You can use that to apply custom vocabularies to your transcription job.",
			"routing": {
				"send": {
					"property": "Settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Content Identification Type",
			"name": "ContentIdentificationType",
			"type": "options",
			"default": "PHI",
			"description": "Labels all personal health information (PHI) identified in your transcript. For more information, see <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/phi-id.html\">Identifying personal health information (PHI) in a transcription</a>.",
			"options": [
				{
					"name": "PHI",
					"value": "PHI"
				}
			],
			"routing": {
				"send": {
					"property": "ContentIdentificationType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Specialty",
			"name": "Specialty",
			"type": "options",
			"default": "PRIMARYCARE",
			"description": "Specify the predominant medical specialty represented in your media. For batch transcriptions, <code>PRIMARYCARE</code> is the only valid value. If you require additional specialties, refer to .",
			"options": [
				{
					"name": "PRIMARYCARE",
					"value": "PRIMARYCARE"
				}
			],
			"routing": {
				"send": {
					"property": "Specialty",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "CONVERSATION",
			"description": "<p>Specify whether your input media contains only one person (<code>DICTATION</code>) or contains a conversation between two people (<code>CONVERSATION</code>).</p> <p>For example, <code>DICTATION</code> could be used for a medical professional wanting to transcribe voice memos; <code>CONVERSATION</code> could be used for transcribing the doctor-patient dialogue during the patient's office visit.</p>",
			"options": [
				{
					"name": "CONVERSATION",
					"value": "CONVERSATION"
				},
				{
					"name": "DICTATION",
					"value": "DICTATION"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>Adds one or more custom tags, each in the form of a key:value pair, to a new medical transcription job at the time you start this new job.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html\">Tagging resources</a>.</p>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Medical Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.StartTranscriptionJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.StartTranscriptionJob",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Start Transcription Job",
					"value": "Transcribe.StartTranscriptionJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transcription Job Name",
			"name": "TranscriptionJobName",
			"type": "string",
			"default": "",
			"description": "<p>A unique name, chosen by you, for your transcription job. The name that you specify is also used as the default name of your transcription output file. If you want to specify a different name for your transcription output, use the <code>OutputKey</code> parameter.</p> <p>This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account. If you try to create a new job with the same name as an existing job, you get a <code>ConflictException</code> error.</p>",
			"routing": {
				"send": {
					"property": "TranscriptionJobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "af-ZA",
			"description": "<p>The language code that represents the language spoken in the input media file.</p> <p>If you're unsure of the language spoken in your media file, consider using <code>IdentifyLanguage</code> or <code>IdentifyMultipleLanguages</code> to enable automatic language identification.</p> <p>Note that you must include one of <code>LanguageCode</code>, <code>IdentifyLanguage</code>, or <code>IdentifyMultipleLanguages</code> in your request. If you include more than one of these parameters, your transcription job fails.</p> <p>For a list of supported languages and their associated language codes, refer to the <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html\">Supported languages</a> table.</p> <note> <p>To transcribe speech in Modern Standard Arabic (<code>ar-SA</code>), your media file must be encoded at a sample rate of 16,000 Hz or higher.</p> </note>",
			"options": [
				{
					"name": "Af ZA",
					"value": "af-ZA"
				},
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "Ar SA",
					"value": "ar-SA"
				},
				{
					"name": "Da DK",
					"value": "da-DK"
				},
				{
					"name": "De CH",
					"value": "de-CH"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "En AB",
					"value": "en-AB"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En IE",
					"value": "en-IE"
				},
				{
					"name": "En IN",
					"value": "en-IN"
				},
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "En WL",
					"value": "en-WL"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "Fa IR",
					"value": "fa-IR"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "He IL",
					"value": "he-IL"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "ID ID",
					"value": "id-ID"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Ms MY",
					"value": "ms-MY"
				},
				{
					"name": "Nl NL",
					"value": "nl-NL"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Ru RU",
					"value": "ru-RU"
				},
				{
					"name": "Ta IN",
					"value": "ta-IN"
				},
				{
					"name": "Te IN",
					"value": "te-IN"
				},
				{
					"name": "Tr TR",
					"value": "tr-TR"
				},
				{
					"name": "Zh CN",
					"value": "zh-CN"
				},
				{
					"name": "Zh TW",
					"value": "zh-TW"
				},
				{
					"name": "Th TH",
					"value": "th-TH"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "Vi VN",
					"value": "vi-VN"
				},
				{
					"name": "Sv SE",
					"value": "sv-SE"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Media Sample Rate Hertz",
			"name": "MediaSampleRateHertz",
			"type": "number",
			"default": 0,
			"description": "<p>The sample rate, in hertz, of the audio track in your input media file.</p> <p>If you don't specify the media sample rate, Amazon Transcribe determines it for you. If you specify the sample rate, it must match the rate detected by Amazon Transcribe. If there's a mismatch between the value that you specify and the value detected, your job fails. In most cases, you can omit <code>MediaSampleRateHertz</code> and let Amazon Transcribe determine the sample rate.</p>",
			"routing": {
				"send": {
					"property": "MediaSampleRateHertz",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Media Format",
			"name": "MediaFormat",
			"type": "options",
			"default": "mp3",
			"description": "Specify the format of your input media file.",
			"options": [
				{
					"name": "Mp 3",
					"value": "mp3"
				},
				{
					"name": "Mp 4",
					"value": "mp4"
				},
				{
					"name": "Wav",
					"value": "wav"
				},
				{
					"name": "Flac",
					"value": "flac"
				},
				{
					"name": "Ogg",
					"value": "ogg"
				},
				{
					"name": "Amr",
					"value": "amr"
				},
				{
					"name": "Webm",
					"value": "webm"
				}
			],
			"routing": {
				"send": {
					"property": "MediaFormat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Media",
			"name": "Media",
			"type": "json",
			"default": "{\n  \"RedactedMediaFileUri\": {}\n}",
			"description": "Describes the Amazon S3 location of the media file you want to use in your request.",
			"routing": {
				"send": {
					"property": "Media",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Output Bucket Name",
			"name": "OutputBucketName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the Amazon S3 bucket where you want your transcription output stored. Do not include the <code>S3://</code> prefix of the specified bucket.</p> <p>If you want your output to go to a sub-folder of this bucket, specify it using the <code>OutputKey</code> parameter; <code>OutputBucketName</code> only accepts the name of a bucket.</p> <p>For example, if you want your output stored in <code>S3://DOC-EXAMPLE-BUCKET</code>, set <code>OutputBucketName</code> to <code>DOC-EXAMPLE-BUCKET</code>. However, if you want your output stored in <code>S3://DOC-EXAMPLE-BUCKET/test-files/</code>, set <code>OutputBucketName</code> to <code>DOC-EXAMPLE-BUCKET</code> and <code>OutputKey</code> to <code>test-files/</code>.</p> <p>Note that Amazon Transcribe must have permission to use the specified location. You can change Amazon S3 permissions using the <a href=\"https://console.aws.amazon.com/s3\">Amazon Web Services Management Console</a>. See also <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/security_iam_id-based-policy-examples.html#auth-role-iam-user\">Permissions Required for IAM User Roles</a>.</p> <p>If you don't specify <code>OutputBucketName</code>, your transcript is placed in a service-managed Amazon S3 bucket and you are provided with a URI to access your transcript.</p>",
			"routing": {
				"send": {
					"property": "OutputBucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Output Key",
			"name": "OutputKey",
			"type": "string",
			"default": "",
			"description": "<p>Use in combination with <code>OutputBucketName</code> to specify the output location of your transcript and, optionally, a unique name for your output file. The default name for your transcription output is the same as the name you specified for your transcription job (<code>TranscriptionJobName</code>).</p> <p>Here are some examples of how you can use <code>OutputKey</code>:</p> <ul> <li> <p>If you specify 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code> and 'my-transcript.json' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/my-transcript.json</code>.</p> </li> <li> <p>If you specify 'my-first-transcription' as the <code>TranscriptionJobName</code>, 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code>, and 'my-transcript' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/my-transcript/my-first-transcription.json</code>.</p> </li> <li> <p>If you specify 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code> and 'test-files/my-transcript.json' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/test-files/my-transcript.json</code>.</p> </li> <li> <p>If you specify 'my-first-transcription' as the <code>TranscriptionJobName</code>, 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code>, and 'test-files/my-transcript' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/test-files/my-transcript/my-first-transcription.json</code>.</p> </li> </ul> <p>If you specify the name of an Amazon S3 bucket sub-folder that doesn't exist, one is created for you.</p>",
			"routing": {
				"send": {
					"property": "OutputKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Output Encryption KMS Key ID",
			"name": "OutputEncryptionKMSKeyId",
			"type": "string",
			"default": "",
			"description": "<p>The KMS key you want to use to encrypt your transcription output.</p> <p>If using a key located in the <b>current</b> Amazon Web Services account, you can specify your KMS key in one of four ways:</p> <ol> <li> <p>Use the KMS key ID itself. For example, <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use an alias for the KMS key ID. For example, <code>alias/ExampleAlias</code>.</p> </li> <li> <p>Use the Amazon Resource Name (ARN) for the KMS key ID. For example, <code>arn:aws:kms:region:account-ID:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use the ARN for the KMS key alias. For example, <code>arn:aws:kms:region:account-ID:alias/ExampleAlias</code>.</p> </li> </ol> <p>If using a key located in a <b>different</b> Amazon Web Services account than the current Amazon Web Services account, you can specify your KMS key in one of two ways:</p> <ol> <li> <p>Use the ARN for the KMS key ID. For example, <code>arn:aws:kms:region:account-ID:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use the ARN for the KMS key alias. For example, <code>arn:aws:kms:region:account-ID:alias/ExampleAlias</code>.</p> </li> </ol> <p>If you don't specify an encryption key, your output is encrypted with the default Amazon S3 key (SSE-S3).</p> <p>If you specify a KMS key to encrypt your output, you must also specify an output location using the <code>OutputLocation</code> parameter.</p> <p>Note that the role making the request must have permission to use the specified KMS key.</p>",
			"routing": {
				"send": {
					"property": "OutputEncryptionKMSKeyId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "KMS Encryption Context",
			"name": "KMSEncryptionContext",
			"type": "json",
			"default": "{}",
			"description": "A map of plain text, non-secret key:value pairs, known as encryption context pairs, that provide an added layer of security for your data. For more information, see <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/key-management.html#kms-context\">KMS encryption context</a> and <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/symmetric-asymmetric.html\">Asymmetric keys in KMS</a>.",
			"routing": {
				"send": {
					"property": "KMSEncryptionContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "Settings",
			"type": "json",
			"default": "{\n  \"ShowSpeakerLabels\": {},\n  \"MaxSpeakerLabels\": {},\n  \"ChannelIdentification\": {},\n  \"ShowAlternatives\": {},\n  \"MaxAlternatives\": {},\n  \"VocabularyFilterName\": {},\n  \"VocabularyFilterMethod\": {}\n}",
			"description": "<p>Specify additional optional settings in your request, including channel identification, alternative transcriptions, speaker partitioning. You can use that to apply custom vocabularies and vocabulary filters.</p> <p>If you want to include a custom vocabulary or a custom vocabulary filter (or both) with your request but <b>do not</b> want to use automatic language identification, use <code>Settings</code> with the <code>VocabularyName</code> or <code>VocabularyFilterName</code> (or both) sub-parameter.</p> <p>If you're using automatic language identification with your request and want to include a custom language model, a custom vocabulary, or a custom vocabulary filter, use instead the <code/> parameter with the <code>LanguageModelName</code>, <code>VocabularyName</code> or <code>VocabularyFilterName</code> sub-parameters.</p>",
			"routing": {
				"send": {
					"property": "Settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Model Settings",
			"name": "ModelSettings",
			"type": "json",
			"default": "{}",
			"description": "<p>Specify the custom language model you want to include with your transcription job. If you include <code>ModelSettings</code> in your request, you must include the <code>LanguageModelName</code> sub-parameter.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/custom-language-models.html\">Custom language models</a>.</p>",
			"routing": {
				"send": {
					"property": "ModelSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Job Execution Settings",
			"name": "JobExecutionSettings",
			"type": "json",
			"default": "{\n  \"DataAccessRoleArn\": {}\n}",
			"description": "<p>Makes it possible to control how your transcription job is processed. Currently, the only <code>JobExecutionSettings</code> modification you can choose is enabling job queueing using the <code>AllowDeferredExecution</code> sub-parameter.</p> <p>If you include <code>JobExecutionSettings</code> in your request, you must also include the sub-parameters: <code>AllowDeferredExecution</code> and <code>DataAccessRoleArn</code>.</p>",
			"routing": {
				"send": {
					"property": "JobExecutionSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Content Redaction",
			"name": "ContentRedaction",
			"type": "json",
			"default": "{\n  \"RedactionOutput\": {},\n  \"PiiEntityTypes\": {}\n}",
			"description": "Makes it possible to redact or flag specified personally identifiable information (PII) in your transcript. If you use <code>ContentRedaction</code>, you must also include the sub-parameters: <code>PiiEntityTypes</code>, <code>RedactionOutput</code>, and <code>RedactionType</code>.",
			"routing": {
				"send": {
					"property": "ContentRedaction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Identify Language",
			"name": "IdentifyLanguage",
			"type": "boolean",
			"default": true,
			"description": "<p>Enables automatic language identification in your transcription job request. Use this parameter if your media file contains only one language. If your media contains multiple languages, use <code>IdentifyMultipleLanguages</code> instead.</p> <p>If you include <code>IdentifyLanguage</code>, you can optionally include a list of language codes, using <code>LanguageOptions</code>, that you think may be present in your media file. Including <code>LanguageOptions</code> restricts <code>IdentifyLanguage</code> to only the language options that you specify, which can improve transcription accuracy.</p> <p>If you want to apply a custom language model, a custom vocabulary, or a custom vocabulary filter to your automatic language identification request, include <code>LanguageIdSettings</code> with the relevant sub-parameters (<code>VocabularyName</code>, <code>LanguageModelName</code>, and <code>VocabularyFilterName</code>). If you include <code>LanguageIdSettings</code>, also include <code>LanguageOptions</code>.</p> <p>Note that you must include one of <code>LanguageCode</code>, <code>IdentifyLanguage</code>, or <code>IdentifyMultipleLanguages</code> in your request. If you include more than one of these parameters, your transcription job fails.</p>",
			"routing": {
				"send": {
					"property": "IdentifyLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Identify Multiple Languages",
			"name": "IdentifyMultipleLanguages",
			"type": "boolean",
			"default": true,
			"description": "<p>Enables automatic multi-language identification in your transcription job request. Use this parameter if your media file contains more than one language. If your media contains only one language, use <code>IdentifyLanguage</code> instead.</p> <p>If you include <code>IdentifyMultipleLanguages</code>, you can optionally include a list of language codes, using <code>LanguageOptions</code>, that you think may be present in your media file. Including <code>LanguageOptions</code> restricts <code>IdentifyLanguage</code> to only the language options that you specify, which can improve transcription accuracy.</p> <p>If you want to apply a custom vocabulary or a custom vocabulary filter to your automatic language identification request, include <code>LanguageIdSettings</code> with the relevant sub-parameters (<code>VocabularyName</code> and <code>VocabularyFilterName</code>). If you include <code>LanguageIdSettings</code>, also include <code>LanguageOptions</code>.</p> <p>Note that you must include one of <code>LanguageCode</code>, <code>IdentifyLanguage</code>, or <code>IdentifyMultipleLanguages</code> in your request. If you include more than one of these parameters, your transcription job fails.</p>",
			"routing": {
				"send": {
					"property": "IdentifyMultipleLanguages",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Language Options",
			"name": "LanguageOptions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>You can specify two or more language codes that represent the languages you think may be present in your media. Including more than five is not recommended. If you're unsure what languages are present, do not include this parameter.</p> <p>If you include <code>LanguageOptions</code> in your request, you must also include <code>IdentifyLanguage</code>.</p> <p>For more information, refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html\">Supported languages</a>.</p> <p>To transcribe speech in Modern Standard Arabic (<code>ar-SA</code>), your media file must be encoded at a sample rate of 16,000 Hz or higher.</p>",
			"routing": {
				"send": {
					"property": "LanguageOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Subtitles",
			"name": "Subtitles",
			"type": "json",
			"default": "{\n  \"Formats\": [\n    null\n  ],\n  \"OutputStartIndex\": {}\n}",
			"description": "Produces subtitle files for your input media. You can specify WebVTT (*.vtt) and SubRip (*.srt) formats.",
			"routing": {
				"send": {
					"property": "Subtitles",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>Adds one or more custom tags, each in the form of a key:value pair, to a new transcription job at the time you start this new job.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html\">Tagging resources</a>.</p>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Language ID Settings",
			"name": "LanguageIdSettings",
			"type": "json",
			"default": "{}",
			"description": "<p>If using automatic language identification in your request and you want to apply a custom language model, a custom vocabulary, or a custom vocabulary filter, include <code>LanguageIdSettings</code> with the relevant sub-parameters (<code>VocabularyName</code>, <code>LanguageModelName</code>, and <code>VocabularyFilterName</code>). Note that multi-language identification (<code>IdentifyMultipleLanguages</code>) doesn't support custom language models.</p> <p> <code>LanguageIdSettings</code> supports two to five language codes. Each language code you include can have an associated custom language model, custom vocabulary, and custom vocabulary filter. The language codes that you specify must match the languages of the associated custom language models, custom vocabularies, and custom vocabulary filters.</p> <p>It's recommended that you include <code>LanguageOptions</code> when using <code>LanguageIdSettings</code> to ensure that the correct language dialect is identified. For example, if you specify a custom vocabulary that is in <code>en-US</code> but Amazon Transcribe determines that the language spoken in your media is <code>en-AU</code>, your custom vocabulary <i>is not</i> applied to your transcription. If you include <code>LanguageOptions</code> and include <code>en-US</code> as the only English language dialect, your custom vocabulary <i>is</i> applied to your transcription.</p> <p>If you want to include a custom language model with your request but <b>do not</b> want to use automatic language identification, use instead the <code/> parameter with the <code>LanguageModelName</code> sub-parameter. If you want to include a custom vocabulary or a custom vocabulary filter (or both) with your request but <b>do not</b> want to use automatic language identification, use instead the <code/> parameter with the <code>VocabularyName</code> or <code>VocabularyFilterName</code> (or both) sub-parameter.</p>",
			"routing": {
				"send": {
					"property": "LanguageIdSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Transcription Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.TagResource",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Tag Resource",
					"value": "Transcribe.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the resource you want to tag. ARNs have the format <code>arn:partition:service:region:account-id:resource-type/resource-id</code>.</p> <p>For example, <code>arn:aws:transcribe:us-west-2:111122223333:transcription-job/transcription-job-name</code>.</p> <p>Valid values for <code>resource-type</code> are: <code>transcription-job</code>, <code>medical-transcription-job</code>, <code>vocabulary</code>, <code>medical-vocabulary</code>, <code>vocabulary-filter</code>, and <code>language-model</code>.</p>",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>Adds one or more custom tags, each in the form of a key:value pair, to the specified resource.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html\">Tagging resources</a>.</p>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Untag Resource",
					"value": "Transcribe.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the Amazon Transcribe resource you want to remove tags from. ARNs have the format <code>arn:partition:service:region:account-id:resource-type/resource-id</code>.</p> <p>For example, <code>arn:aws:transcribe:us-west-2:111122223333:transcription-job/transcription-job-name</code>.</p> <p>Valid values for <code>resource-type</code> are: <code>transcription-job</code>, <code>medical-transcription-job</code>, <code>vocabulary</code>, <code>medical-vocabulary</code>, <code>vocabulary-filter</code>, and <code>language-model</code>.</p>",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Removes the specified tag keys from the specified Amazon Transcribe resource.",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Analytics Category"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.UpdateCallAnalyticsCategory",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Update Call Analytics Category",
					"value": "Transcribe.UpdateCallAnalyticsCategory"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Analytics Category"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Category Name",
			"name": "CategoryName",
			"type": "string",
			"default": "",
			"description": "The name of the Call Analytics category you want to update. Category names are case sensitive.",
			"routing": {
				"send": {
					"property": "CategoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Analytics Category"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rules",
			"name": "Rules",
			"type": "json",
			"default": "[\n  {\n    \"NonTalkTimeFilter\": {\n      \"Threshold\": {},\n      \"AbsoluteTimeRange\": {},\n      \"RelativeTimeRange\": {},\n      \"Negate\": {}\n    },\n    \"InterruptionFilter\": {},\n    \"TranscriptFilter\": {},\n    \"SentimentFilter\": {}\n  }\n]",
			"description": "The rules used for the updated Call Analytics category. The rules you provide in this field replace the ones that are currently being used in the specified category.",
			"routing": {
				"send": {
					"property": "Rules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Analytics Category"
					]
				}
			}
		},
		{
			"displayName": "Input Type",
			"name": "InputType",
			"type": "options",
			"default": "REAL_TIME",
			"description": "Choose whether you want to update a real-time or a post-call category. The input type you specify must match the input type specified when the category was created. For example, if you created a category with the <code>POST_CALL</code> input type, you must use <code>POST_CALL</code> as the input type when updating this category.",
			"options": [
				{
					"name": "REAL TIME",
					"value": "REAL_TIME"
				},
				{
					"name": "POST CALL",
					"value": "POST_CALL"
				}
			],
			"routing": {
				"send": {
					"property": "InputType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Analytics Category"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Analytics Category"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.UpdateMedicalVocabulary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Medical Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.UpdateMedicalVocabulary",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Update Medical Vocabulary",
					"value": "Transcribe.UpdateMedicalVocabulary"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Medical Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vocabulary Name",
			"name": "VocabularyName",
			"type": "string",
			"default": "",
			"description": "The name of the custom medical vocabulary you want to update. Custom medical vocabulary names are case sensitive.",
			"routing": {
				"send": {
					"property": "VocabularyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Medical Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "af-ZA",
			"description": "The language code that represents the language of the entries in the custom vocabulary you want to update. US English (<code>en-US</code>) is the only language supported with Amazon Transcribe Medical.",
			"options": [
				{
					"name": "Af ZA",
					"value": "af-ZA"
				},
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "Ar SA",
					"value": "ar-SA"
				},
				{
					"name": "Da DK",
					"value": "da-DK"
				},
				{
					"name": "De CH",
					"value": "de-CH"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "En AB",
					"value": "en-AB"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En IE",
					"value": "en-IE"
				},
				{
					"name": "En IN",
					"value": "en-IN"
				},
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "En WL",
					"value": "en-WL"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "Fa IR",
					"value": "fa-IR"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "He IL",
					"value": "he-IL"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "ID ID",
					"value": "id-ID"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Ms MY",
					"value": "ms-MY"
				},
				{
					"name": "Nl NL",
					"value": "nl-NL"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Ru RU",
					"value": "ru-RU"
				},
				{
					"name": "Ta IN",
					"value": "ta-IN"
				},
				{
					"name": "Te IN",
					"value": "te-IN"
				},
				{
					"name": "Tr TR",
					"value": "tr-TR"
				},
				{
					"name": "Zh CN",
					"value": "zh-CN"
				},
				{
					"name": "Zh TW",
					"value": "zh-TW"
				},
				{
					"name": "Th TH",
					"value": "th-TH"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "Vi VN",
					"value": "vi-VN"
				},
				{
					"name": "Sv SE",
					"value": "sv-SE"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Medical Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vocabulary File Uri",
			"name": "VocabularyFileUri",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon S3 location of the text file that contains your custom medical vocabulary. The URI must be located in the same Amazon Web Services Region as the resource you're calling.</p> <p>Here's an example URI path: <code>s3://DOC-EXAMPLE-BUCKET/my-vocab-file.txt</code> </p>",
			"routing": {
				"send": {
					"property": "VocabularyFileUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Medical Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Medical Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.UpdateVocabulary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.UpdateVocabulary",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Update Vocabulary",
					"value": "Transcribe.UpdateVocabulary"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vocabulary Name",
			"name": "VocabularyName",
			"type": "string",
			"default": "",
			"description": "The name of the custom vocabulary you want to update. Custom vocabulary names are case sensitive.",
			"routing": {
				"send": {
					"property": "VocabularyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "af-ZA",
			"description": "<p>The language code that represents the language of the entries in the custom vocabulary you want to update. Each custom vocabulary must contain terms in only one language.</p> <p>A custom vocabulary can only be used to transcribe files in the same language as the custom vocabulary. For example, if you create a custom vocabulary using US English (<code>en-US</code>), you can only apply this custom vocabulary to files that contain English audio.</p> <p>For a list of supported languages and their associated language codes, refer to the <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html\">Supported languages</a> table.</p>",
			"options": [
				{
					"name": "Af ZA",
					"value": "af-ZA"
				},
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "Ar SA",
					"value": "ar-SA"
				},
				{
					"name": "Da DK",
					"value": "da-DK"
				},
				{
					"name": "De CH",
					"value": "de-CH"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "En AB",
					"value": "en-AB"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En IE",
					"value": "en-IE"
				},
				{
					"name": "En IN",
					"value": "en-IN"
				},
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "En WL",
					"value": "en-WL"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "Fa IR",
					"value": "fa-IR"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "He IL",
					"value": "he-IL"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "ID ID",
					"value": "id-ID"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Ms MY",
					"value": "ms-MY"
				},
				{
					"name": "Nl NL",
					"value": "nl-NL"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Ru RU",
					"value": "ru-RU"
				},
				{
					"name": "Ta IN",
					"value": "ta-IN"
				},
				{
					"name": "Te IN",
					"value": "te-IN"
				},
				{
					"name": "Tr TR",
					"value": "tr-TR"
				},
				{
					"name": "Zh CN",
					"value": "zh-CN"
				},
				{
					"name": "Zh TW",
					"value": "zh-TW"
				},
				{
					"name": "Th TH",
					"value": "th-TH"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "Vi VN",
					"value": "vi-VN"
				},
				{
					"name": "Sv SE",
					"value": "sv-SE"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Phrases",
			"name": "Phrases",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>Use this parameter if you want to update your custom vocabulary by including all desired terms, as comma-separated values, within your request. The other option for updating your custom vocabulary is to save your entries in a text file and upload them to an Amazon S3 bucket, then specify the location of your file using the <code>VocabularyFileUri</code> parameter.</p> <p>Note that if you include <code>Phrases</code> in your request, you cannot use <code>VocabularyFileUri</code>; you must choose one or the other.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary filter request fails. Refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html\">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p>",
			"routing": {
				"send": {
					"property": "Phrases",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Vocabulary File Uri",
			"name": "VocabularyFileUri",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon S3 location of the text file that contains your custom vocabulary. The URI must be located in the same Amazon Web Services Region as the resource you're calling.</p> <p>Here's an example URI path: <code>s3://DOC-EXAMPLE-BUCKET/my-vocab-file.txt</code> </p> <p>Note that if you include <code>VocabularyFileUri</code> in your request, you cannot use the <code>Phrases</code> flag; you must choose one or the other.</p>",
			"routing": {
				"send": {
					"property": "VocabularyFileUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Data Access Role Arn",
			"name": "DataAccessRoleArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of an IAM role that has permissions to access the Amazon S3 bucket that contains your input files (in this case, your custom vocabulary). If the role that you specify doesn’t have the appropriate permissions to access the specified Amazon S3 location, your request fails.</p> <p>IAM role ARNs have the format <code>arn:partition:iam::account:role/role-name-with-path</code>. For example: <code>arn:aws:iam::111122223333:role/Admin</code>.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns\">IAM ARNs</a>.</p>",
			"routing": {
				"send": {
					"property": "DataAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Transcribe.UpdateVocabularyFilter",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Transcribe.UpdateVocabularyFilter",
			"type": "options",
			"options": [
				{
					"name": "Transcribe Update Vocabulary Filter",
					"value": "Transcribe.UpdateVocabularyFilter"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vocabulary Filter"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vocabulary Filter Name",
			"name": "VocabularyFilterName",
			"type": "string",
			"default": "",
			"description": "The name of the custom vocabulary filter you want to update. Custom vocabulary filter names are case sensitive.",
			"routing": {
				"send": {
					"property": "VocabularyFilterName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "Words",
			"name": "Words",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>Use this parameter if you want to update your custom vocabulary filter by including all desired terms, as comma-separated values, within your request. The other option for updating your vocabulary filter is to save your entries in a text file and upload them to an Amazon S3 bucket, then specify the location of your file using the <code>VocabularyFilterFileUri</code> parameter.</p> <p>Note that if you include <code>Words</code> in your request, you cannot use <code>VocabularyFilterFileUri</code>; you must choose one or the other.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary filter request fails. Refer to <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html\">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p>",
			"routing": {
				"send": {
					"property": "Words",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "Vocabulary Filter File Uri",
			"name": "VocabularyFilterFileUri",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon S3 location of the text file that contains your custom vocabulary filter terms. The URI must be located in the same Amazon Web Services Region as the resource you're calling.</p> <p>Here's an example URI path: <code>s3://DOC-EXAMPLE-BUCKET/my-vocab-filter-file.txt</code> </p> <p>Note that if you include <code>VocabularyFilterFileUri</code> in your request, you cannot use <code>Words</code>; you must choose one or the other.</p>",
			"routing": {
				"send": {
					"property": "VocabularyFilterFileUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "Data Access Role Arn",
			"name": "DataAccessRoleArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of an IAM role that has permissions to access the Amazon S3 bucket that contains your input files (in this case, your custom vocabulary filter). If the role that you specify doesn’t have the appropriate permissions to access the specified Amazon S3 location, your request fails.</p> <p>IAM role ARNs have the format <code>arn:partition:iam::account:role/role-name-with-path</code>. For example: <code>arn:aws:iam::111122223333:role/Admin</code>.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns\">IAM ARNs</a>.</p>",
			"routing": {
				"send": {
					"property": "DataAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vocabulary Filter"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vocabulary Filter"
					]
				}
			}
		},
];
