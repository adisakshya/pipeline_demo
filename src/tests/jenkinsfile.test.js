const fs = require('fs')
const path = require('path')

const jenkinsfile = fs.readFileSync(path.join(__dirname, '../../jenkins/Jenkinsfile'), 'utf8')

describe('Jenkins JUnit report collection', () => {
    it('copies reports into the workspace path scanned by junit', () => {
        expect(jenkinsfile).toContain("executeCommand('docker cp ' + testContainerID + ':/usr/src/app/build ./src/')")
        expect(jenkinsfile).toContain("junit './src/build/reports/*.xml'")
    })
})
