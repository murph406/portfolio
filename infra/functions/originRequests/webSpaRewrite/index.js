'use strict'

const { SSMClient, GetParameterCommand } = require('@aws-sdk/client-ssm')

const ssm = new SSMClient({ region: 'us-east-1' })
const CACHE_MS = 60 * 1000

let cached // { maintenance, expiresAt }, reused across warm invocations

async function isMaintenance(functionName) {
  if (cached && Date.now() < cached.expiresAt) return cached.maintenance

  try {
    // Lambda@Edge has no environment variables, so the stage comes from the function name
    const stage = functionName.match(/-(develop|main)-web-spa-rewrite$/)[1]
    const res = await ssm.send(new GetParameterCommand({ Name: `/portfolio/${stage}/maintenance` }))
    cached = { maintenance: res.Parameter.Value === 'true', expiresAt: Date.now() + CACHE_MS }
    return cached.maintenance
  } catch (err) {
    console.error(err)
    return false // serve the normal site
  }
}

exports.handler = async (event, context) => {
  const request = event.Records[0].cf.request

  if (request.uri.indexOf('.') === -1) request.uri = '/index.html'

  if (await isMaintenance(context.functionName)) {
    const { s3 } = request.origin
    s3.domainName = s3.domainName.replace('-web.s3.', '-web-maintenance.s3.')
    request.headers.host = [{ key: 'Host', value: s3.domainName }]
  }

  return request
}
